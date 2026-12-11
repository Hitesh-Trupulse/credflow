import SiteDocument from "@/components/site/SiteDocument";
import { pageMetadata } from "@/lib/seo/meta";

export const metadata = pageMetadata("privacy-policy", "/privacy-policy");

export default function PrivacyPolicy() {
  return <SiteDocument slug="privacy-policy" />;
}
