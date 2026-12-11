import SiteRuntime from "./SiteRuntime";
import { footerHtml, headerHtml, pages, sheetHtml } from "@/lib/site/content";
import { faqSchema, jsonLd, pageSchema } from "@/lib/seo/schema";

export default function SiteDocument({ slug, children }) {
  const body = pages[slug];
  if (!children && !body) return null;
  const pageJson = pageSchema[slug];
  const faqJson = faqSchema[slug];

  return (
    <>
      {pageJson ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageJson) }} />
      ) : null}
      {faqJson ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJson) }} />
      ) : null}
    <SiteRuntime slug={slug}>
      <div className="cf-site js">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: headerHtml }} />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: sheetHtml }} />
        <main id="app" className="shell">
          <div className="route" data-route={slug}>
            {children || <div dangerouslySetInnerHTML={{ __html: body }} />}
          </div>
        </main>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footerHtml }} />
      </div>
    </SiteRuntime>
    </>
  );
}
