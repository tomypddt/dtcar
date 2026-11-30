import { collection } from "@/app/data/photo-collection";
import styles from "./PhotoCollection.module.css";
export default function PhotoCollection({ids, title, intro, compact=false, vi=false}:{ids:number[];title:string;intro?:string;compact?:boolean;vi?:boolean}) {
  return <section className={`${styles.section} ${compact ? styles.compact : ""}`}>
    <header><p className={styles.kicker}>{vi ? "GÓC ẢNH DT CAR" : "THE DT CAR PHOTO JOURNAL"}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</header>
    <div className={styles.grid}>{ids.map(id => { const p=collection[id]; if(!p)return null; return <figure key={id}>
      <a href={p.src} target="_blank" rel="noreferrer" aria-label={`View full photo: ${p.caption}`}><img src={p.src} alt={p.caption} width={p.width} height={p.height} loading="lazy" decoding="async"/><span className={styles.expand} aria-hidden="true">↗</span></a>
      <figcaption><span lang="en">{p.caption}</span><a href={p.source} target="_blank" rel="noreferrer" aria-label={`Photo source: ${p.caption}`}>{vi ? "Nguồn ảnh ↗" : "Photo source ↗"}</a></figcaption>
    </figure>})}</div>
  </section>;
}
