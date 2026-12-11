import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("innetwork", "/innetwork");

export default function InNetworkPage() {
  return <SiteDocument slug="innetwork" />;
}
