import Link from "next/link";
import { PageHero, SubPage } from "@/app/components/Subpage";
import { galleryPreview } from "@/app/data/gallery";
import { pageMetadata } from "@/app/data/site";
import { articles, type Article } from "@/app/data/stories";

export const metadata = pageMetadata({
  path: "/news/",
  title: "DT Car News | Vehicle Handovers and Fleet Projects",
  description: "Read DT Car’s field reports from vehicle handovers, Philippine EV workshops, fleet installations, charging sites and community events.",
});

const topics = [
  { id: "vehicles", title: "Vehicle sales and service", categories: ["VINFAST NEWS", "VINFAST SALES", "SPECIAL DELIVERY", "VINFAST OWNERS EVENT", "WORKSHOP", "PRE-OWNED VEHICLES"] },
  { id: "fleet-and-charging", title: "Fleet and EV infrastructure", categories: ["GSM PROJECT", "XENTRO MALL", "V-GREEN", "V-GREEN EXPANSION", "INDUSTRY NEWS", "DRIVER RECRUITMENT", "AGENT NETWORK"] },
  { id: "company-and-community", title: "Company and community", categories: [] },
  { id: "travel", title: "Du lịch", categories: ["DT TOUR"] },
];

function StoryCard({ story, featured = false }: { story: Article; featured?: boolean }) {
  const href = `/news/${story.slug}/`;
  return (
    <article className={featured ? "journalCard featured" : "journalCard"}>
      <Link className="journalThumb" href={href} prefetch={false} aria-label={story.title}>
        <img src={galleryPreview(story.hero)} alt={story.heroAlt ?? ""} loading={featured ? "eager" : "lazy"} decoding="async" />
      </Link>
      <div>
        <small>{story.category} · <time dateTime={new Date(story.date + " UTC").toISOString().slice(0, 10)}>{story.category==="DT TOUR"?new Date(story.date+" UTC").toLocaleDateString("vi-VN",{timeZone:"UTC"}):story.date}</time></small>
        {featured ? <h2><Link href={href} prefetch={false}>{story.title}</Link></h2> : <h3 style={{ fontSize: "clamp(24px, 2.4vw, 38px)", lineHeight: 1.12, letterSpacing: "-0.035em", margin: "14px 0" }}><Link href={href} prefetch={false}>{story.title}</Link></h3>}
        <p>{story.dek}</p>
        <Link className="readLink" href={href} prefetch={false} aria-label={story.category==="DT TOUR"?`Đọc bài: ${story.title}`:`Read the full story: ${story.title}`}>{story.category==="DT TOUR"?"Đọc bài viết →":"Read the full story →"}</Link>
      </div>
    </article>
  );
}

export default function NewsPage() {
  const [featured, ...stories] = articles;
  const groups = topics.map(topic => ({
    ...topic,
    stories: stories.filter(story => {
      const assigned = topics.find(candidate => candidate.categories.includes(story.category));
      return topic.id === (assigned?.id ?? "company-and-community");
    }),
  })).filter(topic => topic.stories.length > 0);

  return (
    <SubPage>
      <PageHero label="DT CAR NEWS" title="News from DT Car Philippines" text="Vehicle handovers, workshop updates, fleet projects, EV charging sites, community events and DT Tour stories." />
      <section aria-label="Featured story" className="journalGrid" style={{ paddingTop: "clamp(24px, 5vw, 72px)", paddingBottom: 0 }}>
        <StoryCard story={featured} featured />
      </section>
      <nav className="journalIntro" aria-label="News topics" style={{ paddingTop: "clamp(24px, 5vw, 72px)" }}>
        <p className="eyebrow">Browse by topic</p>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", padding: 0, listStyle: "none" }}>
          {groups.map(group => <li key={group.id}><a className="readLink" href={`#${group.id}`}>{group.title}</a></li>)}
        </ul>
      </nav>
      {groups.map(group => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} style={{ scrollMarginTop: "96px" }}>
          <header className="journalIntro" style={{ paddingTop: 0 }}>
            <h2 id={`${group.id}-title`}>{group.title}</h2>
          </header>
          <div className="journalGrid">
            {group.stories.map(story => <StoryCard key={story.slug} story={story} />)}
          </div>
        </section>
      ))}
    </SubPage>
  );
}
