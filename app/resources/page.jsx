import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("resources", "/resources");

export default function ResourcesPage() {
  return <SiteDocument slug="resources" />;
}
