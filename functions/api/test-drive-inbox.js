export async function onRequestPost({request,env}) {
  const headers = {"Cache-Control":"no-store","X-Robots-Tag":"noindex"};
  const respond = (status, body) => Response.json(body, {status,headers});
  if (request.headers.get("Origin") !== new URL(request.url).origin) return respond(403,{});
  if (!env.SALES_SAVE_KEY || request.headers.get("Authorization") !== "Bearer "+env.SALES_SAVE_KEY) return respond(401,{});
  const cursor = Number(new URL(request.url).searchParams.get("before")) || Number.MAX_SAFE_INTEGER;
  const rows = await env.QUOTES.prepare("SELECT id,name,email,city,created,crm_status FROM test_drive_sales_inbox WHERE created<? ORDER BY created DESC LIMIT 50").bind(cursor).all();
  return respond(200,{requests:rows.results});
}
