import type { ReactNode } from "react";
import { SiteDocument } from "@/app/components/SiteDocument";
import { siteMetadata } from "@/app/data/site";

export const metadata = siteMetadata;

export default async function StoryLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const language = slug === "dt-tour-philippines-curated-journeys" ? "vi" : "en-PH";
  return <SiteDocument language={language}>{children}</SiteDocument>;
}
