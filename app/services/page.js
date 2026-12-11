import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("services", "/services");

export default function ServicesPage() {
  return <SiteDocument slug="services" />;
}
