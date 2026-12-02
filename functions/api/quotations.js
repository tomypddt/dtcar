const folder='1QgDilDVN_v_2THGiJIru3ODDLL70MmPT';
const source='78446f17-ed05-464d-bd73-6ceb724ebb00';
const json=(status,message)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
async function api(url,options){
  const r=await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('upstream '+r.status);
  return r.json();
}
export async function onRequestPost({request,env}){
  if(request.headers.get('Origin')!==new URL(request.url).origin)return json(403,'Nguồn gửi không hợp lệ.');
  if(!env.NOTION_TOKEN||!env.GOOGLE_DRIVE_OAUTH||!env.SALES_SAVE_KEY||!env.QUOTES)return json(503,'DT Car đang thiết lập quyền lưu Drive và Notion.');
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
    const cfg=JSON.parse(env.GOOGLE_DRIVE_OAUTH);
    const token=await api('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({client_id:cfg.client_id,client_secret:cfg.client_secret,refresh_token:cfg.refresh_token,grant_type:'refresh_token'})});
    const google={Authorization:'Bearer '+token.access_token};
    let fileId=row.drive;
    if(!fileId){
      fileId=(await api('https://www.googleapis.com/drive/v3/files/generateIds?count=1',{headers:google})).ids[0];
      await db.prepare('UPDATE quotes SET drive=? WHERE id=?').bind(fileId,id).run();
    }
    const meta=await fetch('https://www.googleapis.com/drive/v3/files/'+fileId+'?fields=id&supportsAllDrives=true',{headers:google,signal:AbortSignal.timeout(12000)});
    if(meta.status===404){
      const boundary='dtcar'+id;
      const metadata={id:fileId,name:'DT Car - '+customer+' - '+id+'.pdf',parents:[folder],mimeType:'application/pdf'};
      const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json\r\n\r\n'+JSON.stringify(metadata)+'\r\n--'+boundary+'\r\nContent-Type: application/pdf\r\n\r\n',pdf,'\r\n--'+boundary+'--']);
      await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true',{method:'POST',headers:{...google,'Content-Type':'multipart/related; boundary='+boundary},body});
    }else if(!meta.ok)throw Error('drive read');
    const url='https://drive.google.com/file/d/'+fileId+'/view';
    const notion=(path,body)=>api('https://api.notion.com/v1/'+path,{method:'POST',headers:{Authorization:'Bearer '+env.NOTION_TOKEN,'Notion-Version':'2025-09-03','Content-Type':'application/json'},body:JSON.stringify(body)});
    const existing=await notion('data_sources/'+source+'/query',{filter:{property:'Google Drive Link',url:{equals:url}},page_size:1});
    const rich=content=>[{type:'text',text:{content}}];
    const page=existing.results[0]||await notion('pages',{parent:{type:'data_source_id',data_source_id:source},properties:{'Quotation Name':{title:rich('Báo giá xe · '+customer)},'Selling Price':{number:total},'Quotation Status':{select:{name:'Draft'}},'Google Drive Link':{url}},children:[{object:'block',type:'paragraph',paragraph:{rich_text:rich(channel+' · '+contact+'\n'+details)}}]});
    await db.prepare('UPDATE quotes SET notion=?,lease=0 WHERE id=?').bind(page.id,id).run();
    return json(200,'Đã lưu PDF trên Drive và tạo báo giá trong Tour Quotations.');
  }catch{
    await db.prepare('UPDATE quotes SET lease=0 WHERE id=?').bind(id).run();
    return json(502,'Chưa xác nhận lưu đủ hai nơi. Hãy bấm lưu lại cùng báo giá.');
  }
}