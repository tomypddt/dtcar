"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { driveCopy, driveModels, languages, type FormLanguage } from "@/app/data/test-drive-copy";
import { measurementId } from "./Analytics";
import styles from "@/app/(en)/products-services/vinfast/model.module.css";

function sourcePath() {
  try {
    const entry=JSON.parse(sessionStorage.getItem("dtcar_drive_entry")||"null");
    if (entry?.page===location.pathname && entry.source!==location.pathname && Date.now()-entry.time<1800000 && /^\/(?:[a-z0-9-]+\/)*$/.test(entry.source)) return entry.source;
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && /^\/(?:[a-z0-9-]+\/)*$/.test(ref.pathname)) return ref.pathname;
  } catch { /* Direct entry. */ }
  return location.pathname;
}
export default function TestDriveRequest({ initialModel = "Undecided" }: { initialModel?: string }) {
  const [language,setLanguage] = useState<FormLanguage>("en");
  const [model,setModel] = useState(initialModel);
  const [area,setArea] = useState("");
  const [busy,setBusy] = useState(false);
  const [ready,setReady]=useState(false);
  const [received,setReceived] = useState(false);
  const [invalid,setInvalid] = useState("");
  const [failed,setFailed] = useState(false);
  const [position,setPosition] = useState("direct");
  const first = useRef(false);
  const sending = useRef(false);
  const attempt = useRef({signature:"", id:""});
  const c = driveCopy[language];
  useEffect(()=>{
    setReady(true);
    try {
      const entry=JSON.parse(sessionStorage.getItem("dtcar_drive_entry")||"null");
      if (entry?.page===location.pathname && Date.now()-entry.time<1800000) setPosition(entry.position);
    } catch { /* Direct entry. */ }
    const selected = new URLSearchParams(location.search).get("lang");
    if (selected && Object.hasOwn(languages,selected)) setLanguage(selected as FormLanguage);
    const anchor = document.querySelector<HTMLAnchorElement>('[data-drive-position][href="#test-drive"]');
    const onClick = () => setPosition(anchor?.dataset.drivePosition || "model");
    anchor?.addEventListener("click",onClick);
    return () => anchor?.removeEventListener("click",onClick);
  },[]);
  function track(event: string, extra: Record<string,string|number> = {}) {
    try {
      if (localStorage.getItem("dtcar_analytics_choice") !== "yes") return;
      (window as Window & {gtag?: (...args: unknown[]) => void}).gtag?.("event",event,{
        send_to:measurementId,form_name:"test_drive",enquiry_service:"dtcar_vinfast_"+(model==="Limo Green"?"limo_green":model.toLowerCase().replace(/[^a-z0-9]/g,"")),
        vehicle_model:model,form_language:language,source_path:sourcePath(),page_location:location.origin+location.pathname,page_path:location.pathname,cta_position:position,...extra
      });
    } catch { /* Consent storage may be unavailable. */ }
  }
  function start() { if (!first.current) { first.current=true; track("test_drive_start"); } }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || received) return;
    const form=event.currentTarget, data=new FormData(form);
    const value=(name:string)=>String(data.get(name)||"").trim();
    const phone=value("phone").replace(/[\s()-]/g,"").replace(/^0/,"+63").replace(/^639/,"+639");
    const issue=!value("name")?"name":!/^\+639\d{9}$/.test(phone)?"phone":!area?"area":area==="Other"&&!value("city")?"city":"";
    setInvalid(issue);setFailed(false);
    if (issue) { (form.elements.namedItem(issue) as HTMLElement)?.focus(); return; }
    const fields={name:value("name"),phone,model,area,city:area==="Other"?value("city"):"",preferred:value("preferred"),website:value("website"),language,source:sourcePath(),page:location.pathname};
    const signature=JSON.stringify(fields);
    if (attempt.current.signature!==signature) attempt.current={signature,id:crypto.randomUUID()};
    const id=attempt.current.id;
    sending.current=true;setBusy(true);
    let category="network";
    try {
      const response=await fetch("https://app.dtcar.ph/api/test-drive",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...fields,id}),signal:AbortSignal.timeout(35000)});
      category="response";
      const result=await response.json();
      if (!response.ok || result.id!==id || result.received!==true || result.emailAccepted!==true) {
        category=["rate_limit","delivery_pending","email_provider","email_configuration","email_not_accepted","fields"].includes(result.error)?result.error:"response";
        throw new Error();
      }
      setReceived(true);
      if (/^\[test\]/i.test(fields.name)) {
        track("test_drive_qa_success", {internal_test:1, debug_mode:1});
      } else {
        track("generate_lead");
      }
    } catch { setFailed(true);track("test_drive_error",{error_type:category}); }
    finally {sending.current=false;setBusy(false);}
  }
  const message=invalid==="name"?c[12]:invalid==="phone"?c[13]:invalid==="city"?c[14]:c[18];
  return <section className={styles.testForm} id="test-drive" lang={language} aria-labelledby="test-drive-title">
    <h2 id="test-drive-title">{c[0]}</h2>
    {received ? <p role="status">{c[11]}</p> : <form method="post" noValidate onSubmit={submit} onChange={()=>setInvalid("")} onFocus={start}>
      <label>Language / Ngôn ngữ<select value={language} onChange={e=>setLanguage(e.target.value as FormLanguage)}>{Object.entries(languages).map(([k,n])=><option value={k} key={k}>{n}</option>)}</select></label>
      <label>{c[1]}<input name="name" autoComplete="name" required maxLength={80} aria-invalid={invalid==="name"}/></label>
      <label>{c[2]}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="09… / +63…" required maxLength={25} aria-invalid={invalid==="phone"}/></label>
      <label>{c[3]}<select name="model" value={model} onChange={e=>setModel(e.target.value)}><option value="Undecided">{c[4]}</option>{driveModels.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>{c[5]}<select name="area" required value={area} onChange={e=>setArea(e.target.value)} aria-invalid={invalid==="area"}><option value="">{c[17]}</option>{["Metro Manila","Cebu","Davao"].map(v=><option key={v}>{v}</option>)}<option value="Other">{c[6]}</option></select></label>
      {area==="Other"&&<label>{c[7]}<input name="city" required maxLength={80} aria-invalid={invalid==="city"}/></label>}
      <label>{c[8]}<input type="datetime-local" name="preferred"/></label>
      <label className={styles.trap} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      {invalid&&<p role="alert">{message}</p>}
      <button type="submit" disabled={busy || !ready}>{busy?c[10]:c[9]}</button>
      {failed&&<p role="alert">{c[15]} <a href="https://m.me/61550266324189">{c[16]}</a></p>}
    </form>}
  </section>;
}
