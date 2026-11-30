import Link from "next/link";

type Props = { label: string; title: string; text: string; image: string; caption: string; action: string; href: string; tone?: "travel" | "dark" };
export default function EditorialHero({label,title,text,image,caption,action,href,tone}:Props){
 return <section className={`editorialHero ${tone ?? ""}`}>
  <div className="editorialHeroCopy"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{text}</p><Link className="editorialAction" href={href}>{action}<span aria-hidden="true">→</span></Link></div>
  <figure><img src={image} alt={caption} fetchPriority="high"/><figcaption>{caption}</figcaption></figure>
 </section>;
}
