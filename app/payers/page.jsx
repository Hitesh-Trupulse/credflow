import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("payers", "/payers");

export default function PayersPage() {
  return <SiteDocument slug="payers" />;
}
