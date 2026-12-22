import { SubPage } from "@/app/components/Subpage";
import { guides } from "@/app/data/guides";
import { pageMetadata } from "@/app/data/site";
import { GuideDirectory } from "./GuideDirectory";
import "./guides.css";

export const metadata = pageMetadata({
  path:"/guides/",
  title:"Car, EV and Driver Guides in the Philippines | DT Car",
  description:"Find a used car, request an appraisal or a VinFast quote, book Philippine travel, or explore Vietnamese driving lessons and licence assistance."
});

export default function GuidesPage() {
  const cards = guides.map(({slug,title,description,category,service,lang,photo,photoWidth})=>({
    slug,title,description,category,service,lang,photoWidth,image:photo
  }));
  return <SubPage><section className="knowledgeHub">
    <header className="knowledgeHead"><p className="eyebrow">DT Car FIELD GUIDE</p>
      <h1>Car, EV and driver guides in the Philippines</h1>
      <p>Buying a used car in Metro Manila? Start with your budget, compare first-year costs or ask which vehicles you can view. For other services, choose a link below.</p>
      <nav className="topicLinks" aria-label="Vehicle and service enquiries">
        <a href="/products-services/used-cars/">Ask which used cars are available in Metro Manila</a>
        <a href="/guides/used-car-500k-manila-shortlist/">Used cars under ₱500,000</a>
        <a href="/guides/new-vs-used-car-philippines/">New vs used car costs</a>
        <a href="/products-services/sell-your-car/">Request a car appraisal</a>
        <a href="/products-services/vinfast/vf3/">VinFast VF 3 prices and battery options</a>
        <a href="/products-services/vinfast/vf7/">VinFast VF 7 prices and variants</a>
        <a href="/business/green-gsm-driver-application/">Apply to drive for Green GSM</a>
        <a href="/business/green-gsm-rental-pasada/">Ask about TNVS EV rental</a>
        <a href="/guides/hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai/" lang="vi">Học lái xe tại Philippines</a>
        <a href="/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/" lang="vi">Tư vấn bằng lái</a>
        <a href="/products-services/tour-philippines/" lang="vi">Tour Philippines</a>
        <a href="/business/vinfast-workshop-service/">VinFast workshop enquiries</a>
        <a href="/business/fleet-installation/">Fleet installation enquiries</a>
        <a href="/business/vgreen-charging-site-proposal/">Propose a V-Green charging site</a>
      </nav>
      <a className="toolLink" href="/tools/ev-cost-calculator/">Try the EV energy cost calculator →</a>
    </header><GuideDirectory cards={cards}/>
  </section></SubPage>;
}
