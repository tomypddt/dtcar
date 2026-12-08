const origin = "https://dtcar.ph";
const source = "b948200a-df96-4e32-98ea-64a7686aac93";
const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store", "Vary": "Origin" };
const reply = (status, body) => Response.json(body, { status, headers });
const rich = content => [{ type: "text", text: { content } }];

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: { ...headers, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" } });
}

async function digest(value) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function notion(env, path, body) {
  const response = await fetch("https://api.notion.com/v1/" + path, {
    method: "POST", signal: AbortSignal.timeout(12000),
    headers: { Authorization: "Bearer " + env.NOTION_TOKEN, "Notion-Version": "2025-09-03", "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error("CRM status " + response.status);
  return response.json();
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== origin) return reply(403, {});
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reply(415, {});
  if (Number(request.headers.get("Content-Length")) > 2048) return reply(413, {});
  const raw = await request.text();
  if (raw.length > 2048) return reply(413, {});
  let data;
  try { data = JSON.parse(raw); } catch { return reply(400, {}); }
  const { id, name, email, city, website } = data || {};
  if (website || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id) ||
      typeof name !== "string" || !name.trim() || name.length > 80 || typeof email !== "string" ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !["Metro Manila", "Cebu", "Davao", "Other"].includes(city)) return reply(422, {});
  if (!env.SALES_SAVE_KEY || !env.QUOTES) return reply(503, {});
  const db = env.QUOTES;
  const now = Date.now();
  const fingerprint = await digest(env.SALES_SAVE_KEY + JSON.stringify([name, email, city]));
  const bucket = await digest(env.SALES_SAVE_KEY + Math.floor(now / 3600000) + ":" + request.headers.get("CF-Connecting-IP"));
  const insert = await db.prepare("INSERT OR IGNORE INTO web_test_drive_receipts(id,fingerprint,bucket,created,lease) SELECT ?,?,?,?,0 WHERE (SELECT COUNT(*) FROM web_test_drive_receipts WHERE bucket=?) < 12").bind(id, fingerprint, bucket, now, bucket).run();
  const row = await db.prepare("SELECT fingerprint, received FROM web_test_drive_receipts WHERE id=?").bind(id).first();
  if (!row) return reply(429, {});
  if (row.fingerprint !== fingerprint) return reply(409, {});
  if (row.received) return reply(200, { received: true, id });
  const lock = await db.prepare("UPDATE web_test_drive_receipts SET lease=? WHERE id=? AND received=0 AND lease<?").bind(now + 60000, id, now).run();
  if (!lock.meta.changes) return reply(409, {});
  const title = (name === "DT CAR INTERNAL TEST" ? "DT CAR INTERNAL TEST · " : "") + "Limo Green test drive · " + id;
  let crmStatus = "delivered";
  try {
    if (!env.NOTION_TOKEN) throw new Error("CRM unavailable");
    let found = false;
    if (!insert.meta.changes) {
      const existing = await notion(env, "data_sources/" + source + "/query", { filter: { property: "Activity Name", title: { equals: title } }, page_size: 1 });
      found = existing.results.length > 0;
    }
    if (!found) await notion(env, "pages", {
      parent: { type: "data_source_id", data_source_id: source },
      properties: {
        "Activity Name": { title: rich(title) }, "Business Unit": { select: { name: "VINFAST" } },
        "Department": { select: { name: "Operations" } }, "Activity Type": { select: { name: "Test Drive" } },
        "Operations Category": { select: { name: "Retail Sales" } }, "Business Type": { select: { name: "Retail Sales" } },
        "Activity Status": { status: { name: "Pending" } },
        "Next Action": { rich_text: rich("Confirm demo vehicle, location and appointment by email.") },
        "Notes": { rich_text: rich([name.trim(), email, city, "Limo Green · dtcar.ph"].join("\n")) }
      }
    });
  } catch (error) {
    crmStatus = /^CRM status [0-9]{3}$/.test(error.message) ? error.message : "CRM unavailable";
    console.error("Test drive delivery", crmStatus);
  }
  // The sales inbox is a durable team destination even when the CRM is unavailable.
  await db.batch([
    db.prepare("INSERT OR IGNORE INTO test_drive_sales_inbox (id,name,email,city,created,crm_status) VALUES (?,?,?,?,?,?)").bind(id,name.trim(),email,city,now,crmStatus),
    db.prepare("UPDATE web_test_drive_receipts SET received=1,lease=0 WHERE id=?").bind(id)
  ]);
  return reply(201, { received: true, id });
}
