pyenv: cannot rehash: /Users/imac/.pyenv/shims isn't writable
pyenv: cannot rehash: /Users/imac/.pyenv/shims isn't writable
pyenv: cannot rehash: /Users/imac/.pyenv/shims isn't writable
"use client";
import { useId, useRef, useState } from "react";
import css from "./campaign-details.module.css";

export default function CopyEnquiry({text,vi}:{text:string;vi:boolean}){
  const area=useRef<HTMLTextAreaElement>(null);
  const [status,setStatus]=useState("");
  const id=useId();
  async function copy(){
    if (!area.current) return;
    try{await navigator.clipboard.writeText(area.current.value);setStatus(vi?"Đã sao chép.":"Copied.");}
    catch{area.current?.focus();area.current?.select();setStatus(vi?"Đã chọn nội dung. Hãy sao chép bằng trình duyệt.":"Text selected. Use your browser’s Copy command.");}
  }
  return <div className={css.copy}><label htmlFor={id}>{vi?"Mẫu tin nhắn để bạn sửa và gửi":"Edit your message, then copy and send it"}</label>
    <textarea id={id} ref={area} defaultValue={text} onChange={()=>setStatus("")} rows={4}/>
    <div><button type="button" onClick={copy}>{vi?"Sao chép mẫu":"Copy message"}</button> <span role="status">{status}</span></div></div>;
}
