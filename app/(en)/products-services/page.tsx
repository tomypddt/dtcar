import PhotoCollection from "@/app/components/PhotoCollection";
import { photoGroups, servicePhotoGroups } from "@/app/data/photo-collection";
import Link from "next/link";
import { SubPage } from "@/app/components/Subpage";
import { adHubPath, adImage, adPath } from "@/app/data/ad-landings";
import { compareLimoMpvPath } from "@/app/data/vinfast-ad-models";
import { pageMetadata } from "@/app/data/site";
import styles from "./landing.module.css";

export const metadata = pageMetadata({
  path: adHubPath,
  title: "Products / Services | DT Car Philippines",
  description: "Explore VinFast EVs, buy or sell a used car, and explore private Philippines tours.",
  image: adImage("vinfast"),
});

type CategoryPage = { slug: string; lang?: "vi"; title: string; description: string; action: string };

const categories: { id: string; title: string; pages: CategoryPage[] }[] = [
  {
    id: "vinfast", title: "Cars",
    pages: [
      { slug: "vinfast", title: "VinFast", description: "Explore the electric vehicle range, with prices, photos and individual model pages.", action: "Explore VinFast" },
      { slug: "used-cars", title: "Buy a used car", description: "View published vehicle examples, then confirm current stock, condition, records and viewing arrangements with the team.", action: "See used cars" },
      { slug: "sell-your-car", title: "Sell your car", description: "See how DT Car appraises and buys used cars, and what to send for a quote.", action: "Get an appraisal" },
    ],
  },
  {
    id: "services", title: "Du lịch",
    pages: [
      { slug: "tour-philippines", lang: "vi", title: "Du lịch Philippines", description: "Chọn điểm đến, xem giá tham khảo, hình ảnh và lịch trình từng tour của DT Tour.", action: "Xem các tour" },
    ],
  },
];

export default function ProductsServices() {
  return <SubPage><div className={styles.wrap}>
    <header className={styles.directoryIntro}>
      <p className={styles.kicker}>DT CAR PHILIPPINES</p>
      <h1>Products / Services</h1>
      <p>Choose a category to go straight to its prices, details and contact options.</p>
    </header>
    {categories.map(group => (
      <section className={styles.catalogue} id={group.id} key={group.id} aria-labelledby={group.id + "-heading"}>
        <h2 id={group.id + "-heading"}>{group.title}</h2>
        <div className={styles.directoryGrid}>
          {group.pages.map(page => (
            <Link className={`${styles.card} ${styles.categoryCard}`} key={page.slug} href={adPath(page.slug)} lang={page.lang}>
              <img src={page.slug==="vinfast"?"/images/collection/13148.webp":page.slug==="used-cars"?"/images/collection/00360.webp":page.slug==="sell-your-car"?"/images/collection/00359.webp":"/images/collection/15057.webp"} alt="" width={1200} height={720} loading="lazy" decoding="async"/>
              <div>
                <h3>{page.title}</h3>
                <p>{page.description}</p>
                <span>{page.action} <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
        {group.id === "vinfast" && <Link className={styles.more} href={compareLimoMpvPath}>Compare Limo Green and MPV 7 →</Link>}
      </section>
    ))}
    <section className={styles.catalogue}><h2>For fleets, workshops & property partners</h2><div className={styles.directoryGrid}>{[
      ["Workshop support","Arrange maintenance, repairs and aftersales coordination.","/business/vinfast-workshop-service/","/images/refresh/workshop.webp"],
      ["Fleet & installation projects","Discuss vehicle preparation, installation scope and field coordination.","/projects/","/images/refresh/fleet-technical.webp"],
      ["Charging-site proposals","Share a location for screening and technical assessment.","/business/vgreen-charging-site-proposal/","/images/vgreen-site.jpeg"],
    ].map(([title,description,href,image])=><Link className={styles.card} href={href} key={href}><img src={image} alt={title} loading="lazy" width={1200} height={720}/><div><h3>{title}</h3><p>{description}</p><span>Explore service →</span></div></Link>)}</div></section>
  <PhotoCollection ids={[13147,358,2089,1915,5148,15047]} title="Explore through photographs." intro="A selection across our automotive, workshop, fleet, charging and travel channels."/></div></SubPage>;
}
