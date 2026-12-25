import { buyingAnswer } from "./buyingAnswer";
import guideServiceCards from "@/app/data/guide-service-cards.json";
import { SalesEnquiry } from "@/app/components/SalesEnquiry";
import { guideAlternates } from "@/app/data/guide-alternates";
import { guideLabels, guideLocale } from "@/app/data/guide-labels";
import {guideSearchTitles} from "@/app/data/search-titles";
import { adLandings, adPath } from "@/app/data/ad-landings";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubPage } from "@/app/components/Subpage";
import { JsonLd } from "@/app/components/JsonLd";
import { guides, guidePath, guidePhotosBySection } from "@/app/data/guides";
import { services, servicePath } from "@/app/data/services";
import { organization, organizationId, origin, pageMetadata } from "@/app/data/site";
import "@/app/(en)/business/[slug]/service.css";
import "@/app/(en)/guides/guides.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({slug}) => ({slug}));
const getGuide = (slug: string) => guides.find(g => g.slug === slug) ?? notFound();
const canonicalGuideReferences: Readonly<Record<string, string>> = {
  "/products-services/hoc-lai-xe/": "/guides/hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai/",
  "/vi/hoc-lai-xe-philippines/": "/guides/hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai/",
  "/business/ads/hoc-lai-xe/": "/guides/hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai/",
  "/products-services/tu-van-bang-lai/": "/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/",
  "/vi/tu-van-bang-lai-philippines/": "/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/",
  "/business/ads/tu-van-bang-lai/": "/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/",
};
export async function generateMetadata({params}: Props) {
 const g = getGuide((await params).slug);
 return pageMetadata({path: guidePath(g.slug), title: guideSearchTitles[g.slug] ?? g.title + " | DT Car", description:g.description, languages:guideAlternates(g.slug), image:g.photo, published:g.date, locale:guideLocale(g.lang)});
}
type GuideServiceCard = {label:string;href:string;src:string;alt:string;kind:string};
const guideServiceBySlug = guideServiceCards as Record<string, GuideServiceCard>;
const viCardText: Record<string,string> = {
  driving:"DT Car có dịch vụ dạy lái xe và hỗ trợ thủ tục bằng lái tại Philippines.",
  tour:"Xem các lịch trình và lựa chọn tour từ DT Tour.",
  transfer:"Tra giá xe theo tuyến, điểm đón và nhu cầu hành lý của đoàn.",
  "used-buy":"Gửi ngân sách và mẫu xe bạn muốn tìm. DT Car sẽ kiểm tra xe còn bán và trao đổi lịch xem.",
  "used-sell":"Gửi thông tin xe để DT Car trao đổi về việc định giá.",
  workshop:"Hỏi DT Car về lịch kiểm tra hay bảo dưỡng VinFast.",
  contact:"Xem các kênh liên hệ chính thức của DT Car.",
  vinfast:"Xem các lựa chọn VinFast và hỏi báo giá hoặc lịch lái thử."
};
const enCardCopy: Record<string,[string,string]> = {
  tour:["Explore itineraries and tour options from DT Tour.","See tour options"],
  transfer:["Check a chauffeured ride estimate for your route and luggage needs.","Check ride estimates"],
  "used-buy":["Tell DT Car your budget and preferred model. Ask which cars are available and where you can view them.","Ask about available cars"],
  "used-sell":["Share your vehicle details with DT Car to ask about an appraisal.","Request an appraisal"],
  workshop:["Ask DT Car about a VinFast inspection or service appointment.","Ask about servicing"],
  contact:["Find DT Car’s official channels and contact the appropriate team.","See contact options"],
  vinfast:["Explore VinFast options and ask DT Car about a quote or a test drive.","Explore VinFast"]
};
const cardTranslations: Record<string,Record<string,[string,string]>> = {
  "zh-Hans":{"used-buy":["告诉 DT Car 您的预算和意向车型，咨询在售车辆及看车地点。","咨询在售二手车"],"used-sell":["向 DT Car 提供车辆信息并咨询估价。","咨询二手车估价"],vinfast:["了解 VinFast 车型，并向 DT Car 咨询。","查看 VinFast"]},
  "fil-PH":{"used-buy":["Ibigay ang budget at modelong hinahanap mo. Itanong kung aling sasakyan ang available at kung saan ito puwedeng tingnan.","Magtanong tungkol sa available na sasakyan"]},
  ko:{"used-buy":["예산과 원하는 차종을 알려 주세요. 현재 판매 중인 차량과 차량을 볼 수 있는 장소를 문의하세요.","판매 중인 중고차 문의"],"used-sell":["DT Car에 차량 정보를 보내고 매입 견적을 문의하세요.","차량 견적 문의"],vinfast:["VinFast 모델과 견적을 알아보세요.","차량 보기"],transfer:["이동 경로와 짐에 맞는 차량을 알아보세요.","차량 요금 확인"]}
};
export default async function GuidePage({params}: Props) {
 const g=getGuide((await params).slug), service=services.find(s=>s.slug===g.service), url=origin+guidePath(g.slug);
 const landingSlugs: Record<string,string> = {
   "used-cars-manila":"used-cars", "sell-my-car-manila":"sell-your-car",
   "vinfast-test-drive":"vinfast", "vinfast-vf6-vf7-philippines":"vinfast",
   travel:"tour-philippines", "driving-lessons":"hoc-lai-xe", licence:"tu-van-bang-lai"
 };
 const landing = adLandings.find(page => page.slug === landingSlugs[g.service]);
 const isGsmProgramme = g.service === "green-gsm-driver-application" || g.service === "green-gsm-rental-pasada";
 const gsmActionLabels = g.lang === "fil-PH"
   ? { rental: "I-message ang TNVS Car Rental", driver: "I-message ang driver recruitment team" }
   : { rental: "Message TNVS Car Rental", driver: "Message driver recruitment" };
 const gsmActionLabel = g.service === "green-gsm-rental-pasada" ? gsmActionLabels.rental : gsmActionLabels.driver;
 const gsmMessenger = isGsmProgramme && service
   ? service.action.href + "?ref=" + encodeURIComponent(g.slug)
   : undefined;
 const gsmFacebookPage = isGsmProgramme && service
   ? service.references.find(reference => reference.href.startsWith("https://www.facebook.com/"))
   : undefined;
 const comparisonRental = g.slug === "green-gsm-driver-job-or-ev-rental"
   ? services.find(item => item.slug === "green-gsm-rental-pasada")
   : undefined;
 const filipinoDriverApplication = g.lang === "fil-PH" && g.service === "green-gsm-driver-application";
 const isTravel = g.service === "travel";
 const displayCategory=isTravel?"DU LỊCH PHILIPPINES":g.category;
 const isCalculator = g.service === "ev-cost-calculator";
 const labels = guideLabels(g.lang);
 const dateFormat = new Intl.DateTimeFormat(g.lang, {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
 const formattedDate = dateFormat.format(new Date(g.date));
 const sourceDate = g.priceComparison?.checked ?? g.sourcesChecked;
 const checkedDate = sourceDate ? dateFormat.format(new Date(sourceDate)) : formattedDate;
 const languageContacts: Record<string,string> = {vi:"https://m.me/dtcarphil","zh-Hans":"https://m.me/61552426496371",ko:"https://m.me/61581792126050"};
 const languageContact = languageContacts[g.lang];
 const action = isTravel ? {href:g.lang === "vi" ? "/products-services/tour-philippines/" : "/travel/",label:labels.travel}
   : isCalculator ? {href:"/tools/ev-cost-calculator/",label:labels.calculator}
   : languageContact ? {href:languageContact,label:labels.message}
   : g.lang === "fil-PH" ? {href:servicePath(g.service),label:filipinoDriverApplication ? "Makipag-ugnayan tungkol sa driver application" : g.service === "green-gsm-rental-pasada" ? "Tingnan ang rental guide" : labels.continue}
   : service?.action ?? {href:"/contact/",label:labels.message};
 const salesHref = isTravel ? "https://m.me/dulichphilippinesdttour" : languageContact ?? (g.service === "sell-my-car-manila" ? "https://m.me/61596445001029" : "https://m.me/61550266324189");
 const salesLabel = g.lang === "vi" ? (isTravel ? "Nhắn DT Tour để nhận lịch và báo giá" : "Nhắn DT Car bằng tiếng Việt") : g.service === "sell-my-car-manila" ? "Ask for a vehicle appraisal" : g.service === "used-cars-manila" ? "Request available used cars" : "Request a VinFast quote";
 const enquiryLink = salesHref + "?ref=" + encodeURIComponent(g.slug);
 const priceGuideModel = g.slug === "vinfast-vf3-price-philippines" ? { name: "VF 3", path: "/products-services/vinfast/vf3/", variants: "Base, Eco and Plus" }
   : g.slug === "vinfast-vf7-eco-plus-price" ? { name: "VF 7", path: "/products-services/vinfast/vf7/", variants: "Eco and Plus" }
   : undefined;
 const actionText = g.lang === "en-PH" ? (priceGuideModel ? `Ask for a dated ${priceGuideModel.name} quotation for ${priceGuideModel.variants} on the same battery terms, or request a test drive to compare the exact trims. Confirm your city and availability with DT Car.` : isTravel ? "Send your route, travel date and group size to DT Tour." : isCalculator ? "Use your local rate and expected driving distance." : service?.summary) : undefined;
 const direct = g.related.map(slug => guides.find(other => other.slug === slug)).filter(other => other !== undefined);
 const related = [...direct, ...guides.filter(other => other.related.includes(g.slug) && !g.related.includes(other.slug))].slice(0, 6);
 const illustrationCredit = ({vi:"Ảnh minh họa do AI tạo · DT Car", "fil-PH":"Larawang likha ng AI · DT Car", "zh-Hans":"AI 插图 · DT Car", ko:"AI 제작 일러스트 · DT Car"} as Record<string, string>)[g.lang] ?? "AI-generated illustration · DT Car";
 const references = g.references.flatMap(reference => {
   const href = reference.href;
   const localHref = href.startsWith(origin + "/") ? href.slice(origin.length) : href;
   const canonical = canonicalGuideReferences[localHref.endsWith('/') ? localHref : localHref + '/'];
   if (!canonical) return [reference];
   if (canonical === guidePath(g.slug)) return [];
   return [{ ...reference, href: href.startsWith(origin + "/") ? origin + canonical : canonical }];
 });
 const photoAtSection = guidePhotosBySection(g);
 const serviceCard = guideServiceBySlug[g.slug];
 const cardCopy = serviceCard && (g.lang === "vi"
   ? [viCardText[serviceCard.kind], serviceCard.kind === "used-buy" ? "Hỏi xe đang bán" : serviceCard.label]
   : cardTranslations[g.lang]?.[serviceCard.kind] ?? enCardCopy[serviceCard.kind]);
 const earlyServiceLinks: Record<string, {href: string; label: string}> = {
   "used-cars-manila": {href:"/products-services/used-cars/",label:"Browse DT Car’s used-car options and ask what is available"},
   "sell-my-car-manila": {href:"/products-services/sell-your-car/",label:"Send your vehicle details for an appraisal"},
   "vinfast-test-drive": {href:"/products-services/vinfast/",label:"Compare VinFast models and request a quote"},
   "vinfast-vf6-vf7-philippines": {href:"/products-services/vinfast/",label:"Compare VinFast models and request a quote"},
   "vinfast-workshop-service": {href:"/business/vinfast-workshop-service/",label:"Ask about a VinFast service appointment"},
   "fleet-installation": {href:"/business/fleet-installation/",label:"Request a fleet installation quotation"},
   "electric-fleet-quotation-philippines": {href:"/business/electric-fleet-quotation-philippines/",label:"Request a fleet vehicle quotation"},
   "vgreen-charging-site-proposal": {href:"/business/vgreen-charging-site-proposal/",label:"Send a V-Green site proposal"}
 };
 const cardLocalPath = serviceCard?.href.startsWith(origin + "/") ? serviceCard.href.slice(origin.length) : undefined;
 const specificModelPath = cardLocalPath && /^\/products-services\/vinfast\/(?:vf3|vf5|vf6|vf7|vf8|vf9|limo-green|mpv-7)\/$/.test(cardLocalPath) ? cardLocalPath : undefined;
 const specificTourPath = cardLocalPath && cardLocalPath.startsWith("/products-services/tour-philippines/") ? cardLocalPath : undefined;
 const firstLicence = ["nguoi-viet-lan-dau-xin-bang-lai-o-philippines", "nguoi-viet-hoi-bang-lai-philippines-lan-dau-phan-biet-truong-tu-van-va-lto"].includes(g.slug);
 const kerbAccess = g.slug === "limo-green-demo-kerb-access-passenger";
 const sevenSeatGuide = g.slug === "vinfast-vf-mpv-7-versus-limo-green-for-a-seven-seat-shortlist" && !!g.priceComparison;
 const compareBatteries = g.slug === "vinfast-battery-subscription-comparison";
 const limoBooking = g.slug === "booking-a-limo-green-demonstration-in-metro-manila";
 const usedBuyerGuide = [
   "used-car-500k-manila-shortlist",
   "new-vs-used-car-philippines",
   "small-suv-check-engine-bay-paperwork-field-guide",
   "small-suv-insurance-and-key-inventory-field-guide"
 ].includes(g.slug);
 const buyerAnswer = buyingAnswer(g);
 const driverApplication = g.slug === "green-gsm-driver-application-guide";
 const earlyServiceLink = g.quickAnswerLink
   ?? (usedBuyerGuide ? { ...earlyServiceLinks["used-cars-manila"], label: "Ask which used cars are available" } : undefined)
   ?? (g.lang === "en-PH"
     ? (specificModelPath && serviceCard?.kind === "vinfast"
       ? {href:specificModelPath,label:"See the model, price options and ask for a quote"}
       : earlyServiceLinks[g.service])
     : g.lang === "vi" && isTravel
       ? {href:specificTourPath ?? "/products-services/tour-philippines/",label:"Xem lịch trình và hỏi báo giá DT Tour"}
       : g.lang === "vi" && g.service === "driving-lessons" && g.slug !== "hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai"
         ? {href:"/guides/hoc-lai-xe-so-tu-dong-o-manila-khi-chua-tung-cam-lai/",label:"Xem hướng dẫn đăng ký học lái và liên hệ đội tiếng Việt"}
         : g.lang === "vi" && g.service === "licence" && g.slug !== "nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau"
           ? {href:"/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/",label:"Xem hướng dẫn và hỏi đội tư vấn bằng lái tiếng Việt"}
           : undefined);
 const cardHeading = ({vi:"Dịch vụ DT Car", "zh-Hans":"DT Car 服务", ko:"DT Car 서비스"} as Record<string,string>)[g.lang] ?? "DT Car services";
 const structuredData = {
   "@graph": [
     {
       "@type": "Article",
       "@id": url + "#article",
       headline: g.title,
       description: g.description,
       abstract: g.summary,
       articleSection: displayCategory,
       mainEntityOfPage: { "@type": "WebPage", "@id": url },
       url,
       datePublished: g.date,
       dateModified: g.updated ?? g.date,
       inLanguage: g.lang,
       image: [origin + g.photo],
       author: { "@id": organizationId },
       publisher: { "@id": organizationId },
       ...(references.length ? { citation: references.map(reference => reference.href) } : {}),
     },
     organization,
     {
       "@type": "BreadcrumbList",
       itemListElement: [
         { "@type": "ListItem", position: 1, name: labels.home, item: origin + "/" },
         { "@type": "ListItem", position: 2, name: labels.guides, item: origin + "/guides/" },
         { "@type": "ListItem", position: 3, name: g.title, item: url },
       ],
     },
   ],
 };
 const headerContact = comparisonRental ? { href: "#quick-answer", label: "Choose a team" }
   : gsmMessenger ? { href: gsmMessenger, label: g.lang === "fil-PH" ? "Mag-message" : "Message us", service: g.service }
   : g.lang === "vi" ? {href:salesHref,label:isTravel ? "Nhắn DT Tour" : "Nhắn DT Car",service:g.service}
   : undefined;
 return <SubPage vi={g.lang === "vi"} translations={guideAlternates(g.slug)} contact={headerContact}><JsonLd data={structuredData}/>
 <article className="serviceGuide knowledgeArticle" lang={g.lang}>
 <nav className="guideCrumbs" aria-label={isTravel?"Đường dẫn":"Breadcrumb"}><Link href="/">{labels.home}</Link><span>/</span><Link href="/guides/">{labels.guides}</Link><span>/</span><span>{displayCategory}</span></nav>
 <header className="knowledgeHead">
   <p className="eyebrow">{displayCategory}</p><h1>{g.title}</h1>
   <p>{g.intro ?? g.description}</p>
   {kerbAccess && g.quickAnswerLink && (
     <p className="guidePriceLinks"><a href={g.quickAnswerLink.href + "#prices"}>{g.quickAnswerLink.label}</a></p>
   )}
   <small>DT Car · <time dateTime={g.date}>{formattedDate}</time></small>
 </header>
 <div className="guideLayout"><div className="guideContent">
 <aside id="quick-answer" className="answerBox" data-compact-answer={buyerAnswer || driverApplication || kerbAccess || compareBatteries || sevenSeatGuide || usedBuyerGuide ? "true" : undefined}>
 <strong>{labels.quick}</strong>
 {buyerAnswer ?? <p>{g.summary}</p>}
 {driverApplication && <p className="driverExample"><b>Sample message</b><br/>“I’m applying to drive for Green GSM in [city]. I have a [licence type] licence and can attend on [date]. What should I bring, and where is the interview?”</p>}
 {limoBooking && <p><a className="guideAction" data-drive-model="Limo Green" href="/products-services/vinfast/limo-green/#test-drive">Request a Limo Green test drive</a></p>}
 {firstLicence && <p><a className="guideAction" href="#enquiry-message">Xem hướng dẫn và hỏi đội tư vấn bằng lái tiếng Việt</a></p>}
 {firstLicence && <p><Link href="/guides/nguoi-viet-da-co-bang-lai-muon-hoi-thu-tuc-o-philippines-bat-dau-tu-dau/">Đã có bằng lái Việt Nam? Xem hướng dẫn dành cho người đã có bằng.</Link></p>}
 {compareBatteries && (
   <div className="guidePriceLinks">
     <a href="/products-services/vinfast/limo-green/#prices">Limo Green prices</a>
     <a href="/products-services/vinfast/mpv-7/#prices">VF MPV 7 prices</a>
   </div>
 )}
 {sevenSeatGuide && <p><strong>Choose a model in the table to see its price options and request a test drive.</strong></p>}
 {!sevenSeatGuide && !buyerAnswer && !firstLicence && !limoBooking && !kerbAccess && earlyServiceLink && <p>{earlyServiceLink.href.startsWith("/products-services/vinfast/") ? <a href={earlyServiceLink.href}>{earlyServiceLink.label}</a> : <Link href={earlyServiceLink.href}>{earlyServiceLink.label}</Link>}</p>}
 {gsmMessenger && <p><a className="guideAction" href={gsmMessenger} data-enquiry-service={g.service}>{gsmActionLabel} →</a></p>}
 {comparisonRental && <p><a className="guideAction" href={comparisonRental.action.href + "?ref=" + encodeURIComponent(g.slug)} data-enquiry-service={comparisonRental.slug}>{gsmActionLabels.rental} →</a></p>}
 </aside>
 {g.priceComparison && (
   <div className="guideTableWrap" data-seven-seat={sevenSeatGuide || undefined}>
     <table className="guideTable" style={{ minWidth: 0 }}>
       <caption>{g.priceComparison.caption} · {checkedDate}</caption>
       <thead>
         <tr><th scope="col">Model</th><th scope="col">With battery subscription</th><th scope="col">Battery included</th></tr>
       </thead>
       <tbody>
         {g.priceComparison.models.map(model => (
           <tr key={model.href}>
             <th scope="row"><Link href={model.href}>{model.name}</Link></th>
             <td>{model.withSubscription}</td>
             <td>{model.batteryIncluded}</td>
           </tr>
         ))}
       </tbody>
     </table>
     {sevenSeatGuide && earlyServiceLink && <a href={earlyServiceLink.href}>View all VinFast models</a>}
   </div>
 )}
 <figure className="checklistGraphic leadVisual">
   <img src={g.photo} fetchPriority="high"
     srcSet={g.photoWidth > 480 ? [480, 800].filter(width => width < g.photoWidth).map(width => `/images/gallery/guide-cards/${g.slug}-${width}.webp ${width}w`).concat(`${g.photo} ${g.photoWidth}w`).join(", ") : undefined}
     sizes="(max-width: 850px) 94vw, 780px" width={g.photoWidth} height={g.photoHeight} alt={g.photoAlt} />
   {g.photoSource && <figcaption><a href={g.photoSource}>{g.photoCredit ?? (isTravel ? "DT Tour · Facebook" : "DT Car · Facebook")}</a></figcaption>}
   {!g.photoSource && g.photoCredit && <figcaption>{g.photoCredit}</figcaption>}
   {g.photoKind === "illustration" && <figcaption>{illustrationCredit}</figcaption>}
 </figure>
 {!isGsmProgramme && g.enquiry && <SalesEnquiry initialMessage={firstLicence ? "Mình chưa từng có bằng lái, ở __. Nhờ DT Car hướng dẫn thủ tục LTO lần đầu và tách phí nhà nước với phí hỗ trợ." : g.enquiry} topic={g.title} vietnamese={g.lang === "vi"} team={isTravel ? "DT Tour" : "DT Car"} messenger={enquiryLink} buttonLabel={salesLabel} service={g.service} />}
 <nav className="articleContents" aria-label={labels.contents}><strong>{labels.contents}</strong><ol>{g.sections.map((s,i)=><li key={s.heading}><a href={'#section-'+i}>{s.heading}</a></li>)}</ol></nav>

 {g.sections.map((s,i)=><section id={'section-'+i} key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}{photoAtSection.filter(item => item.section === i).map(({ photo }) => (
   <figure className="checklistGraphic supportingVisual" key={photo.src}>
     <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
     <figcaption><a href={photo.source}>{photo.credit ?? (isTravel ? "DT Tour · Facebook" : "DT Car · Facebook")}</a></figcaption>
   </figure>
 ))}</section>)}
 {g.checklist.length > 0 && <section className="takeaway"><h2>{labels.checklist}</h2><ul>{g.checklist.map(c=><li key={c}>{c}</li>)}</ul></section>}
 {references.length>0&&<section className="sourceList"><h2>{labels.sources}</h2><ul>{references.map(r=><li key={r.href}><a href={r.href}>{r.label}</a></li>)}</ul><p>{labels.checked} · {checkedDate}</p></section>}
 {serviceCard && cardCopy ? <section className="guideServiceCard" aria-label={cardHeading}>
   <img src={serviceCard.src} alt={g.lang === "vi" ? serviceCard.alt : ""} width={320} height={200} loading="lazy" decoding="async" />
   <div><h2>{cardHeading}</h2><p>{cardCopy[0]}</p>
   <a className="guideAction" href={serviceCard.href} data-enquiry-service={serviceCard.kind === "driving" ? g.service : undefined}>{cardCopy[1]} →</a></div>
 </section> : <section><h2>{labels.next}</h2>{!isGsmProgramme && !g.enquiry && actionText && <p>{actionText}</p>}<a className="guideAction" href={comparisonRental && service ? service.action.href : gsmMessenger ?? (g.enquiry ? enquiryLink : action.href)} data-enquiry-service={isGsmProgramme || g.enquiry ? g.service : undefined}>{isGsmProgramme ? gsmActionLabel : g.enquiry ? salesLabel : action.label} →</a>
   {priceGuideModel && <p><a className="guideAction" href={priceGuideModel.path + "#test-drive"} data-drive-model={priceGuideModel.name}>Request a {priceGuideModel.name} test drive →</a></p>}
   {comparisonRental && <p><a className="guideAction" href={comparisonRental.action.href} data-enquiry-service={comparisonRental.slug}>{gsmActionLabels.rental} →</a></p>}
   {gsmFacebookPage && <p><a href={gsmFacebookPage.href}>{g.lang === "fil-PH" ? "Buksan ang Facebook Page" : "Open the Facebook Page"}</a></p>}</section>}
 </div><aside className="guideAside"><h2>{labels.services}</h2><ul>{landing && (!isTravel || g.lang === "vi") && <li><Link href={adPath(landing.slug)} lang={landing.lang}>{landing.label}</Link></li>}{isTravel && g.lang !== "vi" && <li><Link href="/travel/">{labels.travel}</Link></li>}{service&&<li><Link href={servicePath(service.slug)}>{service.name}</Link></li>}<li><Link href="/contact/">{labels.contact}</Link></li>{(isCalculator || g.service.includes("vinfast") || g.service.includes("charging")) && <li><Link href="/tools/ev-cost-calculator/">{labels.calculator}</Link></li>}<li><Link href="/guides/">{labels.guides}</Link></li></ul>{related.length>0&&<div><strong>{labels.related}</strong>{related.map(r=><Link key={r.slug} prefetch={false} href={guidePath(r.slug)}>{r.title}</Link>)}</div>}<div><strong>{labels.about}</strong><p>DT Car · <Link href="/editorial-policy/">{labels.policy}</Link></p></div></aside></div>
 </article></SubPage>
}
