import CompanyProfile from "@/app/components/CompanyProfile";
import {SubPage} from "@/app/components/Subpage";
import {pageMetadata,profileLanguages} from "@/app/data/site";
export const metadata = pageMetadata({
  path: "/vi/",
  title: "DT Car | Mua bán ô tô và dịch vụ xe tại Philippines",
  description: "Tìm hiểu đội ngũ DT Car tại Philippines, dịch vụ mua bán xe VinFast và xe cũ, hậu mãi, dự án Green GSM, trạm sạc và kênh liên hệ tiếng Việt.",
  locale: "vi_VN",
  languages: profileLanguages,
});
export default function Page(){return <SubPage profile><CompanyProfile locale="vi"/></SubPage>;}
