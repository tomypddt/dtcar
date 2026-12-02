const source='78446f17-ed05-464d-bd73-6ceb724ebb00';
const json=(status,message)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
async function api(url,options){
  const r=await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('upstream '+r.status);
  return r.json();
}
async function driveRequest(env,payload){
  const endpoint=new URL(env.DRIVE_UPLOAD_URL);
  if(endpoint.origin!=='https://script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))throw Error('drive endpoint');
  let result=await fetch(endpoint,{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,key:env.DRIVE_UPLOAD_KEY}),signal:AbortSignal.timeout(30000)});
  if(result.status===302||result.status===303){
    const next=new URL(result.headers.get('Location'),endpoint);
    if(next.origin!=='https://script.googleusercontent.com')throw Error('drive redirect');
    result=await fetch(next,{redirect:'manual',signal:AbortSignal.timeout(15000)});
  }
  if(!result.ok)throw Error('drive HTTP '+result.status);
  const data=await result.json().catch(()=>{throw Error('drive response format')});
  if(data.error)throw Error('drive script '+(/^(auth|folder|allocate|upload|invalid)$/.test(data.error)?data.error:'rejected'));
  if(typeof data.id!=='string'||!/^[A-Za-z0-9_-]{10,200}$/.test(data.id))throw Error('drive file id');
  return data.id;
}
export async function onRequestPost({request,env}){
  if(request.headers.get('Origin')!==new URL(request.url).origin)return json(403,'Nguồn gửi không hợp lệ.');
  if(!env.NOTION_TOKEN||!env.DRIVE_UPLOAD_URL||!env.DRIVE_UPLOAD_KEY||!env.SALES_SAVE_KEY||!env.QUOTES)return json(503,'DT Car đang thiết lập quyền lưu Drive và Notion.');
  if(request.headers.get('Authorization')!=='Bearer '+env.SALES_SAVE_KEY)return json(401,'Mã lưu nội bộ chưa đúng.');
  if(Number(request.headers.get('Content-Length'))>2500000)return json(413,'PDF quá lớn.');
  const f=await request.formData().catch(()=>null);
  if(!f)return json(400,'Dữ liệu không hợp lệ.');
  const id=f.get('id'),customer=f.get('name'),contact=f.get('contact'),channel=f.get('channel'),details=f.get('details'),total=Number(f.get('total')),pdf=f.get('pdf');
  if(!/^[0-9a-f-]{36}$/.test(id)||![customer,contact,channel,details].every(s=>typeof s==='string'&&s.trim()&&s.length<=1500)||!Number.isSafeInteger(total)||total<=0||!(pdf instanceof File)||pdf.size>2200000||await pdf.slice(0,5).text()!=='%PDF-')return json(400,'Kiểm tra lại thông tin báo giá.');
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([customer,contact,channel,details,total])))),b=>b.toString(16).padStart(2,'0')).join('');
  const db=env.QUOTES;
  const now=Date.now();
  await db.prepare('INSERT OR IGNORE INTO quotes(id,digest,lease) VALUES(?,?,0)').bind(id,digest).run();
  const row=await db.prepare('SELECT * FROM quotes WHERE id=?').bind(id).first();
  if(row.digest!==digest)return json(409,'Mã báo giá đã dùng cho nội dung khác.');
  if(row.notion)return json(200,'Đã lưu PDF trên Drive và tạo báo giá trong Tour Quotations.');
  const lock=await db.prepare('UPDATE quotes SET lease=? WHERE id=? AND lease<? AND notion IS NULL').bind(now+120000,id,now).run();
  if(!lock.meta.changes)return json(409,'Báo giá đang được lưu. Vui lòng thử lại sau.');
  try{
    let fileId=row.drive;
    if(!fileId){
      fileId=await driveRequest(env,{action:'allocate'});
      await db.prepare('UPDATE quotes SET drive=? WHERE id=?').bind(fileId,id).run();
    }
    const bytes=new Uint8Array(await pdf.arrayBuffer());
    const parts=[];
    for(let offset=0;offset<bytes.length;offset+=16384){
      parts.push(String.fromCharCode(...bytes.subarray(offset,offset+16384)));
    }
    const uploaded=await driveRequest(env,{action:'upload',fileId,quoteId:id,name:customer,pdf:btoa(parts.join(''))});
    if(uploaded!==fileId)throw Error('drive id mismatch');
    const url='https://drive.google.com/file/d/'+fileId+'/view';
    const notion=(path,body)=>api('https://api.notion.com/v1/'+path,{method:'POST',headers:{Authorization:'Bearer '+env.NOTION_TOKEN,'Notion-Version':'2025-09-03','Content-Type':'application/json'},body:JSON.stringify(body)});
    const existing=await notion('data_sources/'+source+'/query',{filter:{property:'Google Drive Link',url:{equals:url}},page_size:1});
    const rich=content=>[{type:'text',text:{content}}];
    const page=existing.results[0]||await notion('pages',{parent:{type:'data_source_id',data_source_id:source},properties:{'Quotation Name':{title:rich('Báo giá xe · '+customer)},'Selling Price':{number:total},'Quotation Status':{select:{name:'Draft'}},'Google Drive Link':{url}},children:[{object:'block',type:'paragraph',paragraph:{rich_text:rich(channel+' · '+contact+'\n'+details)}}]});
    await db.prepare('UPDATE quotes SET notion=?,lease=0,last_error=NULL WHERE id=?').bind(page.id,id).run();
    return json(200,'Đã lưu PDF trên Drive và tạo báo giá trong Tour Quotations.');
  }catch(err){
    const reason=String(err.message||'');
    const known=/^(drive (?:HTTP [0-9]{3}|endpoint|redirect|response format|file id|id mismatch|script (?:auth|folder|allocate|upload|invalid|rejected))|upstream [0-9]{3})$/.test(reason);
    await db.prepare('UPDATE quotes SET lease=0,last_error=? WHERE id=?').bind(known?reason:'upstream transport',id).run();
    return json(502,'Chưa xác nhận lưu đủ hai nơi. Hãy bấm lưu lại cùng báo giá.');
  }
}