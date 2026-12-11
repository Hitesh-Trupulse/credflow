import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("index", "/");

export default function Home() {
  return <SiteDocument slug="index" />;
}
