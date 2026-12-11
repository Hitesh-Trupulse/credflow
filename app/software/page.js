import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("software", "/software");

export default function SoftwarePage() {
  return <SiteDocument slug="software" />;
}
