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
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    setCanCopy(Boolean(field.current?.value.trim()));
  }, [initialMessage]);

  async function copyMessage() {
    const message = field.current?.value;
    if (!message?.trim()) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus(vietnamese ? "Đã sao chép. Mở Messenger rồi dán tin nhắn." : "Copied. Open Messenger and paste your message.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus(vietnamese ? "Đã chọn nội dung. Dùng lệnh sao chép trên thiết bị." : "Text selected. Use your device’s copy command.");
    }
  }
  return <section className="salesEnquiry">
    <h2>{vietnamese ? "Gửi yêu cầu cho " + team : "Contact " + team}</h2>
    <form action="mailto:management@dtcar.ph" method="get" data-enquiry-service={service}>
      <input type="hidden" name="subject" value={team + " · " + topic} />
      <label htmlFor="enquiry-message">{vietnamese ? "Điền chỗ trống rồi sao chép vào Messenger, hoặc gửi qua email." : "Fill in the blanks, then copy your message to Messenger or send it by email."}</label>
      <textarea id="enquiry-message" name="body" ref={field} rows={4} defaultValue={initialMessage}
        onChange={event => { setCanCopy(Boolean(event.target.value.trim())); setStatus(""); }} />
      <div className="enquiryActions">
        <button type="button" onClick={copyMessage} disabled={!canCopy}>{vietnamese ? "Sao chép tin nhắn" : "Copy message"}</button>
        <a className="guideAction" href={messenger} data-enquiry-service={service}>{buttonLabel} →</a>
        <button type="submit">{vietnamese ? "Mở email đã điền sẵn" : "Open email draft"}</button>
      </div>
    </form>
    <small role="status">{status}</small>
  </section>;
}
