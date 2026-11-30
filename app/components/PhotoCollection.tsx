import { collection, type CollectionPhoto } from "@/app/data/photo-collection";
import styles from "./PhotoCollection.module.css";

type Props = {
  title: string;
  intro?: string;
  compact?: boolean;
  vi?: boolean;
} & ({ ids: number[]; photos?: never } | { photos: CollectionPhoto[]; ids?: never });

export default function PhotoCollection(props: Props) {
  const { title, intro, compact = false, vi = false } = props;
  const photos = props.photos ?? (props.ids ?? []).map(id => collection[id]).filter(Boolean);
  if (photos.length === 0) return null;

  return <section className={`${styles.section} ${compact ? styles.compact : ""}`}>
    <header><h2>{title}</h2>{intro && <p>{intro}</p>}</header>
    <div className={styles.grid}>
      {photos.map(photo => {
        const caption = photo.captionVi ?? photo.caption;
        const vietnamese = vi || Boolean(photo.captionVi);
        return <figure key={photo.src}>
          <a href={photo.src} target="_blank" rel="noreferrer" aria-label={`${vietnamese ? "Xem ảnh đầy đủ" : "View full photo"}: ${caption}`}>
            <img src={photo.src} alt={caption} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
            <span className={styles.expand} aria-hidden="true">↗</span>
          </a>
          <figcaption>
            <span lang={photo.captionVi ? "vi" : "en"}>{caption}</span>
            <a href={photo.source} target="_blank" rel="noreferrer" aria-label={`${vietnamese ? "Nguồn ảnh" : "Photo source"}: ${caption}`}>{vietnamese ? "Nguồn ảnh ↗" : "Photo source ↗"}</a>
          </figcaption>
        </figure>;
      })}
    </div>
  </section>;
}
