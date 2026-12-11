"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  initialMessage: string;
  topic: string;
  vietnamese: boolean;
  team: string;
  messenger: string;
  buttonLabel: string;
  service: string;
};

export function SalesEnquiry({ initialMessage, topic, vietnamese, team, messenger, buttonLabel, service }: Props) {
  const [canCopy, setCanCopy] = useState(Boolean(initialMessage.trim()));
  const [status, setStatus] = useState("");
  const form = useRef<HTMLDivElement>(null);
  const field = () => form.current?.querySelector("textarea");
  // React initializes textarea.value during hydration. Keep this native control intact
  // so typing before the client bundle arrives survives that transition.
  const escapedMessage = initialMessage.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const textarea = '<textarea id="enquiry-message" name="body" rows="4">\n' + escapedMessage + '</textarea>';
  useEffect(() => {
    setCanCopy(Boolean(field()?.value.trim()));
  }, [initialMessage]);

  async function copyMessage() {
    const message = field()?.value;
    if (!message?.trim()) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus(vietnamese ? "Đã sao chép. Mở Messenger rồi dán tin nhắn." : "Copied. Open Messenger and paste your message.");
    } catch {
      field()?.focus();
      field()?.select();
      setStatus(vietnamese ? "Đã chọn nội dung. Dùng lệnh sao chép trên thiết bị." : "Text selected. Use your device’s copy command.");
    }
  }
  return <section className="salesEnquiry">
    <h2>{vietnamese ? "Gửi yêu cầu cho " + team : "Contact " + team}</h2>
    <div ref={form} onInput={event => {
      if (event.target instanceof HTMLTextAreaElement) { setCanCopy(Boolean(event.target.value.trim())); setStatus(""); }
    }}>

      <label htmlFor="enquiry-message">{vietnamese ? "Điền chỗ trống rồi sao chép vào Messenger, hoặc gửi qua email." : "Fill in the blanks, then copy your message to Messenger or send it by email."}</label>
      <div dangerouslySetInnerHTML={{ __html: textarea }} />
      <div className="enquiryActions">
        <button type="button" onClick={copyMessage} disabled={!canCopy}>{vietnamese ? "Sao chép tin nhắn" : "Copy message"}</button>
        <a className="guideAction" href={messenger} data-enquiry-service={service}>{buttonLabel} →</a>
        <a data-enquiry-email={team + " · " + topic} data-enquiry-service={service} href={"mailto:management@dtcar.ph?subject=" + encodeURIComponent(team + " · " + topic) + "&body=" + encodeURIComponent(initialMessage)}>{vietnamese ? "Mở email đã điền sẵn" : "Open email draft"}</a>
      </div>
    </div>
    <small role="status">{status}</small>
  </section>;
}
