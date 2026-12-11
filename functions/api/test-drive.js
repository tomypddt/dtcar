const origin = "https://dtcar.ph";
const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store", "Vary": "Origin" };
const reply = (status, body) => Response.json(body, { status, headers });
const models = ["Undecided", "VF 3", "VF 5 Plus", "VF 6", "VF 7", "All-New VF 8", "VF 9 Plus", "Limo Green", "VF MPV 7"];
export function onRequestOptions() {
  return new Response(null, { status: 204, headers: { ...headers, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" } });
}
async function digest(value) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}
const clean = (s, max) => typeof s === "string" && s.trim() && s.length <= max && !/[\x00-\x1f\x7f]/.test(s);
const escape = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function validPath(path) {
  return typeof path === "string" && path.length <= 240 && /^\/(?:[a-z0-9-]+\/)*$/.test(path);
}
export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== origin) return reply(403,{error:"origin"});
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reply(415,{error:"format"});
  const raw = await request.text();
  if (raw.length > 3072) return reply(413,{error:"size"});
  let d;
  try { d=JSON.parse(raw); } catch { return reply(400,{error:"format"}); }
  const phone = typeof d?.phone === "string" ? d.phone.replace(/[\s()-]/g,"").replace(/^0/,"+63").replace(/^639/,"+639") : "";
  if (!d || d.website || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(d.id) ||
      !clean(d.name,80) || !/^\+639\d{9}$/.test(phone) || !models.includes(d.model) ||
      !["Metro Manila","Cebu","Davao","Other"].includes(d.area) || (d.area==="Other" && !clean(d.city,80)) ||
      !["en","vi","zh","fil","ko"].includes(d.language) || !validPath(d.source) || !validPath(d.page) ||
      (d.preferred && !(typeof d.preferred==="string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d.preferred) && Number.isFinite(Date.parse(d.preferred+"+08:00"))))) return reply(422,{error:"fields"});
  if (!env.QUOTES || !env.SALES_SAVE_KEY || !env.TEST_DRIVE_MAILER) return reply(503,{error:"email_configuration"});
  const now=Date.now(), db=env.QUOTES;
  const area=d.area==="Other"?d.city.trim():d.area;
  const fields=[d.name.trim(),phone,d.model,area,d.preferred||"",d.language,d.source,d.page];
  const fingerprint=await digest(env.SALES_SAVE_KEY+JSON.stringify(fields));
  const bucket=await digest(env.SALES_SAVE_KEY+Math.floor(now/3600000)+":"+request.headers.get("CF-Connecting-IP"));
  await db.prepare("INSERT OR IGNORE INTO web_test_drive_receipts(id,fingerprint,bucket,created,lease) SELECT ?,?,?,?,0 WHERE (SELECT COUNT(*) FROM web_test_drive_receipts WHERE bucket=?)<12").bind(d.id,fingerprint,bucket,now,bucket).run();
  const row=await db.prepare("SELECT fingerprint,received FROM web_test_drive_receipts WHERE id=?").bind(d.id).first();
  if (!row) return reply(429,{error:"rate_limit"});
  if (row.fingerprint!==fingerprint) return reply(409,{error:"request_changed"});
  if (row.received) return reply(200,{id:d.id,received:true,emailAccepted:true});
  // Never re-send an ambiguous dispatch. A lost client response can replay an accepted receipt.
  const claim=await db.prepare("UPDATE web_test_drive_receipts SET lease=? WHERE id=? AND received=0 AND lease=0").bind(now,d.id).run();
  if (!claim.meta.changes) return reply(409,{error:"delivery_pending"});
  const stamp=new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",dateStyle:"medium",timeStyle:"medium"}).format(now);
  const rows=[["Name",fields[0]],["Call back",phone],["Model",d.model],["Area",area],["Preferred time (Manila)",d.preferred||"Arrange by phone"],["Submitted (Manila)",stamp],["Form language",d.language],["Started from",origin+d.source],["Form page",origin+d.page],["Reference",d.id]];
  const subject="[Test Drive] "+d.model+" | "+area+" | "+fields[0];
  const html=rows.map(([k,v])=>"<p><strong>"+k+"</strong> "+(k==="Call back"?'<a href="tel:'+phone+'">'+phone+'</a>':escape(v))+"</p>").join("");
  try {
    const result=await env.TEST_DRIVE_MAILER.sendBooking({subject,text:rows.map(([k,v])=>k+": "+v).join("\n"),html});
    if (!result?.messageId) {
      if (result?.rejected) await db.prepare("UPDATE web_test_drive_receipts SET lease=0 WHERE id=? AND received=0").bind(d.id).run();
      return reply(503,{error:"email_provider"});
    }
    await db.prepare("UPDATE web_test_drive_receipts SET received=1,lease=0 WHERE id=?").bind(d.id).run();
    return reply(201,{id:d.id,received:true,emailAccepted:true});
  } catch { return reply(503,{error:"delivery_pending"}); }
}
