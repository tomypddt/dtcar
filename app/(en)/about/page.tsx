import CompanyProfile from "@/app/components/CompanyProfile";
import {SubPage} from "@/app/components/Subpage";
import {pageMetadata,profileLanguages} from "@/app/data/site";
export const metadata = pageMetadata({
  path: "/about/",
  title: "About DT Car Philippines | Automotive and Mobility in Pasay",
  description: "Meet the Pasay team behind DT Car’s VinFast sales, used-car business, Green GSM fleet projects, EV charging site work and Philippine travel services.",
  languages: profileLanguages,
});
export default function Page(){return <SubPage profile><CompanyProfile locale="en"/></SubPage>;}
