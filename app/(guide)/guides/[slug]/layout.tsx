import type { ReactNode } from "react";
import { SiteDocument } from "@/app/components/SiteDocument";
import { guides } from "@/app/data/guides";
import { siteMetadata } from "@/app/data/site";

// Registered before the guide HTML is interactive. Both typing and activating
// the email link must use the native textarea value, including before hydration.
const draftScript = `(function () {
  function refresh(event) {
    if (!(event.target instanceof Element)) return;
    const section = event.target.closest(".salesEnquiry");
    if (!section) return;
    const link = section.querySelector("a[data-enquiry-email]");
    const field = section.querySelector("textarea");
    if (link && field) link.href = "mailto:management@dtcar.ph?subject=" + encodeURIComponent(link.dataset.enquiryEmail) + "&body=" + encodeURIComponent(field.value);
  }
  document.addEventListener("input", refresh, true);
  document.addEventListener("click", refresh, true);
})();`;

export const metadata = siteMetadata;

export default async function GuideLayout({children,params}:{children:ReactNode;params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const guide = guides.find(item => item.slug === slug);
  return <SiteDocument language={guide?.lang ?? "en-PH"}><script dangerouslySetInnerHTML={{__html:draftScript}}/>{children}</SiteDocument>;
}
