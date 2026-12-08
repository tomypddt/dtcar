"use client";

import { useRef, useState, type FormEvent } from "react";
import { measurementId } from "./Analytics";
import { analyticsPageLocation } from "@/app/data/analytics-page-location";
import styles from "@/app/(en)/products-services/vinfast/model.module.css";

export default function TestDriveRequest() {
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");
  const sending = useRef(false);
  const attempt = useRef({ fields: "", id: "" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || receipt) return;
    const form = new FormData(event.currentTarget);
    const fields = { name: String(form.get("name")).trim(), email: String(form.get("email")).trim(), city: String(form.get("city")), website: String(form.get("website") || "") };
    const signature = JSON.stringify(fields);
    if (signature !== attempt.current.fields) attempt.current = { fields: signature, id: crypto.randomUUID() };
    const { id } = attempt.current;
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("https://app.dtcar.ph/api/test-drive", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, id }), signal: AbortSignal.timeout(35000)
      });
      if (!response.ok) throw new Error("Delivery pending");
      const result = await response.json();
      if (!result.received || result.id !== id) throw new Error("Missing receipt");
      setReceipt(id);
      try {
        if (localStorage.getItem("dtcar_analytics_choice") === "yes") {
          const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
          analytics.gtag?.("event", "generate_lead", {
            send_to: measurementId, enquiry_service: "dtcar_vinfast_limo_green", form_name: "test_drive",
            page_location: analyticsPageLocation(window.location), page_path: window.location.pathname,
            ...(fields.name === "DT CAR INTERNAL TEST" ? { internal_test: 1, debug_mode: true } : {})
          });
        }
      } catch { /* Delivery is already confirmed even if analytics is unavailable. */ }
    } catch {
      setError("We could not confirm receipt. Wait a minute and retry with the same details, or contact DT Car through Messenger.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  return <section className={styles.testForm} id="test-drive" aria-labelledby="test-drive-title">
    <h2 id="test-drive-title">Request a Limo Green test drive</h2>
    {receipt ? <div role="status"><strong>DT Car received your request.</strong><p>Our sales team will email you to confirm a location and time. Your reference is {receipt}.</p></div> :
      <form onSubmit={submit}>
        <p>Tell us where you want to try the Limo Green. Sales will use your email to arrange the appointment.</p>
        <label>Name<input name="name" autoComplete="name" required maxLength={80}/></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>Preferred area<select name="city" required defaultValue=""><option value="" disabled>Select an area</option>{["Metro Manila","Cebu","Davao","Other"].map(city => <option key={city}>{city}</option>)}</select></label>
        <label className={styles.trap} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
        <small>DT Car will use these details for this request. <a href="/privacy/">Privacy policy</a></small>
        <button type="submit" disabled={busy}>{busy ? "Sending…" : "Send test drive request"}</button>
        {error && <p role="alert">{error}</p>}
      </form>}
  </section>;
}
