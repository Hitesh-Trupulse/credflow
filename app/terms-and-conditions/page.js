import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("terms-and-conditions", "/terms-and-conditions");

export default function TermsAndConditions() {
  return <SiteDocument slug="terms-and-conditions" />;
}
