import { collection } from "@/app/data/photo-collection";
import styles from "./PhotoCollection.module.css";
export default function PhotoCollection({ids, title, intro, compact=false, vi=false}:{ids:number[];title:string;intro?:string;compact?:boolean;vi?:boolean}) {
  const tour=ids.length>0&&ids.every(id=>Boolean(collection[id]?.captionVi));
  return <section className={`${styles.section} ${compact ? styles.compact : ""}`}>
    <header><p className={styles.kicker}>{tour ? "GÓC ẢNH DT TOUR" : vi ? "GÓC ẢNH DT CAR" : "THE DT CAR PHOTO JOURNAL"}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</header>
    <div className={styles.grid}>{ids.map(id => { const p=collection[id]; if(!p)return null; const caption=p.captionVi??p.caption; const vietnamese=vi||Boolean(p.captionVi); return <figure key={id}>
      <a href={p.src} target="_blank" rel="noreferrer" aria-label={`${vietnamese?"Xem ảnh đầy đủ":"View full photo"}: ${caption}`}><img src={p.src} alt={caption} width={p.width} height={p.height} loading="lazy" decoding="async"/><span className={styles.expand} aria-hidden="true">↗</span></a>
      <figcaption><span lang={vietnamese?"vi":"en"}>{caption}</span><a href={p.source} target="_blank" rel="noreferrer" aria-label={`${vietnamese?"Nguồn ảnh":"Photo source"}: ${caption}`}>{vietnamese ? "Nguồn ảnh ↗" : "Photo source ↗"}</a></figcaption>
    </figure>})}</div>
  </section>;
}
