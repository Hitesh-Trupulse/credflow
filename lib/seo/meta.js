const SITE = "https://www.credflow.ai";

/** Date the case-study byline and Article dates ship with. */
export const CASE_STUDY_DATE = "2026-12-11";
export const CASE_STUDY_DATE_LABEL = "December 11, 2026";

export const titles = {
  index: "CredFlow AI - Healthcare Credentialing Management Software",
  software: "Provider Credentialing Software with AI Agents | CredFlow AI",
  services: "Credentialing Services | CredFlow AI",
  innetwork: "InNetwork.ai — Provider Network Lookup | CredFlow AI",
  payers: "Payer Directory Auditor | CredFlow AI",
  resources: "Credentialing & Payer Enrollment Guides | CredFlow AI",
  "terms-and-conditions": "Terms & Conditions | CredFlow AI",
  "privacy-policy": "Privacy Policy | CredFlow AI",
  demo: "Book a Credentialing Software Demo | CredFlow AI",
  modules: "AI Modules for Your Credentialing System | CredFlow AI",
  customers: "Who We Help: Credentialing & Enrollment Teams | CredFlow AI",
  "credentialing-terms": "Healthcare Credentialing Terms Glossary | CredFlow AI",
  "caqh-credentialing-enrollment": "How CAQH Fits Into Provider Enrollment | CredFlow AI",
  "choosing-credentialing-software": "How to Choose Credentialing Software | CredFlow AI",
  "delegated-vs-non-delegated": "Delegated vs Non-Delegated Credentialing | CredFlow AI",
  "payer-enrollment-roles": "Payer Enrollment vs Credentialing Specialist | CredFlow AI",
  "provider-enrollment-guide": "Provider Enrollment & Credentialing Guide | CredFlow AI",
  "medicaid-provider-enrollment": "Medicaid Provider Enrollment Guide | CredFlow AI",
  "specialty-credentialing-services": "Specialty Credentialing: Dental, Mental Health | CredFlow AI",
  "credentialing-specialist-role": "Credentialing Specialist Role Explained | CredFlow AI",
  "case-study-telehealth-audit": "Telehealth Payer Enrollment Audit Case Study | CredFlow AI",
  "case-study-credentialing-consultancy": "Credentialing Consultancy Case Study | CredFlow AI",
};

const descriptions = {
  index:
    "CredFlow AI automates healthcare provider credentialing, enrollment, and onboarding so medical groups get providers in-network and billing faster.",
  software:
    "AI provider credentialing software and payer enrollment platform for in-house teams.",
  services:
    "Done-for-you medical credentialing and payer enrollment services: CAQH managed, applications submitted, and payer follow-up tracked live in CredFlow AI.",
  innetwork:
    "Enter an NPI. InNetwork.ai tells you where that provider likely appears in-network across supported payers.",
  payers:
    "Payer directory auditing for health plans. CredFlow compares enrollment records against payer-side data.",
  resources:
    "Practical guides on credentialing, payer enrollment, and the operations behind getting providers billable.",
  "privacy-policy":
    "CredFlow AI Privacy Policy - How we collect, use, and protect your information.",
  "terms-and-conditions":
    "CredFlow AI Terms and Conditions - Read our terms of service for using our credentialing platform.",
};

const OG_IMAGE = {
  url: "/images/logoo.png",
  width: 790,
  height: 164,
  alt: "CredFlow AI - Credentialing Made Easy",
};

export function pageMetadata(slug, path) {
  const title = titles[slug];
  if (!title) return {};
  const url = path === "/" ? SITE : `${SITE}${path}`;
  const description = descriptions[slug];
  // Child openGraph replaces the root layout object, so images must be set here
  // or shared links lose the preview image.
  const metadata = {
    title: { absolute: title },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "CredFlow AI",
      title,
      images: [OG_IMAGE],
    },
  };
  if (description) {
    metadata.description = description;
    metadata.openGraph.description = description;
  }
  return metadata;
}
