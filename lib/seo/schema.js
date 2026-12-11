import { CASE_STUDY_DATE } from "./meta";
import { servicesFaqs, softwareFaqs } from "./faqs";

const ORG = "https://www.credflow.ai/#organization";
const SITE = "https://www.credflow.ai/#website";
const HOME = "https://www.credflow.ai/";

export function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function crumb(id, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

function homeCrumb(id, pageName, pageUrl) {
  return crumb(id, [
    ["Home", HOME],
    [pageName, pageUrl],
  ]);
}

function publisher() {
  return { "@id": ORG };
}

function websiteRef() {
  return { "@id": SITE };
}

export const sitewideSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG,
      name: "CredFlow AI",
      url: HOME,
      logo: {
        "@type": "ImageObject",
        url: "https://www.credflow.ai/images/logoo.png",
      },
      description:
        "CredFlow AI automates healthcare provider credentialing, payer enrollment and onboarding, so medical groups get providers in-network and billing faster.",
      email: "hello@credflow.ai",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "hello@credflow.ai",
        areaServed: "US",
        availableLanguage: "English",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nashville",
        addressRegion: "TN",
        addressCountry: "US",
      },
      areaServed: "US",
      sameAs: ["https://www.linkedin.com/company/credflow-ai/"],
    },
    {
      "@type": "WebSite",
      "@id": SITE,
      url: HOME,
      name: "CredFlow AI",
      publisher: publisher(),
      inLanguage: "en-US",
    },
  ],
};

function webPage({ url, id, name, description, mainEntity }) {
  const page = {
    "@type": "WebPage",
    "@id": id,
    url,
    name,
    description,
    isPartOf: websiteRef(),
    publisher: publisher(),
    inLanguage: "en-US",
  };
  if (mainEntity) page.mainEntity = { "@id": mainEntity };
  return page;
}

function articlePage({
  slug,
  name,
  description,
  headline,
  articleDescription,
  date,
  section,
  crumbParent,
}) {
  const url = `https://www.credflow.ai/${slug}`;
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    author: {
      "@type": "Organization",
      name: "CredFlow AI Team",
      url: HOME,
    },
    publisher: publisher(),
    image: "https://www.credflow.ai/images/logoo.png",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en-US",
    description: articleDescription,
  };
  if (date) {
    article.datePublished = date;
    article.dateModified = date;
  }
  if (section) article.articleSection = section;
  const parent = crumbParent || ["Resources", "https://www.credflow.ai/resources"];
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPage({ url, id: `${url}#webpage`, name, description }),
      article,
      crumb(`${url}#breadcrumb`, [
        ["Home", HOME],
        parent,
        [headline, url],
      ]),
    ],
  };
}

function faqPage(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

const softwareUrl = "https://www.credflow.ai/software";
const servicesUrl = "https://www.credflow.ai/services";
const modulesUrl = "https://www.credflow.ai/modules";
const innetworkUrl = "https://www.credflow.ai/innetwork";
const payersUrl = "https://www.credflow.ai/payers";
const customersUrl = "https://www.credflow.ai/customers";
const resourcesUrl = "https://www.credflow.ai/resources";
const demoUrl = "https://www.credflow.ai/demo";

export const pageSchema = {
  index: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.credflow.ai/#webpage",
        url: HOME,
        name: "CredFlow AI - Healthcare Credentialing Management Software",
        description:
          "CredFlow AI automates healthcare provider credentialing, enrollment, and onboarding so medical groups get providers in-network and billing faster.",
        isPartOf: websiteRef(),
        publisher: publisher(),
        inLanguage: "en-US",
        about: publisher(),
      },
    ],
  },
  software: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: softwareUrl,
        id: `${softwareUrl}#webpage`,
        name: "Provider Credentialing Software with AI Agents | CredFlow AI",
        description:
          "Provider credentialing software with AI agents that handle primary source verification, payer applications and follow-up for in-house teams.",
        mainEntity: `${softwareUrl}#software`,
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${softwareUrl}#software`,
        name: "CredFlow AI",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Provider credentialing and payer enrollment software",
        operatingSystem: "Web",
        url: softwareUrl,
        description:
          "AI credentialing software and payer enrollment platform for in-house teams. AI agents handle primary source verification, payer applications, follow-ups and status tracking.",
        featureList: [
          "Credentialing / primary source verification automation",
          "Payer enrollment with AI follow-ups and one-click CAQH sync",
          "Real-time credentialing status monitoring and alerts",
          "Pipeline dashboard",
          "Roster automation",
          "AI communication center",
        ],
        publisher: publisher(),
        provider: publisher(),
      },
      homeCrumb(`${softwareUrl}#breadcrumb`, "Credentialing Software", softwareUrl),
    ],
  },
  services: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: servicesUrl,
        id: `${servicesUrl}#webpage`,
        name: "Credentialing Services | CredFlow AI",
        description:
          "Done-for-you medical credentialing and payer enrollment services: CAQH managed, applications submitted, and payer follow-up tracked live in CredFlow AI.",
        mainEntity: `${servicesUrl}#service`,
      }),
      {
        "@type": "Service",
        "@id": `${servicesUrl}#service`,
        name: "Credentialing and Payer Enrollment Services",
        serviceType: "Provider credentialing and payer enrollment",
        provider: publisher(),
        areaServed: { "@type": "Country", name: "United States" },
        audience: {
          "@type": "Audience",
          audienceType: "Medical groups, hospitals, telehealth companies and RCM organizations",
        },
        description:
          "Done-for-you credentialing and payer enrollment: CredFlow AI specialists collect documents, manage CAQH, submit applications to commercial and government payers and follow up until providers are effective.",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Enrollment services",
          itemListElement: [
            "New payer enrollment for providers and groups",
            "CAQH profile setup and maintenance",
            "Application preparation and submission (commercial and government payers)",
            "Payer follow-up and status tracking to effective date",
            "Revalidation and re-credentialing support",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      homeCrumb(`${servicesUrl}#breadcrumb`, "Credentialing Services", servicesUrl),
    ],
  },
  modules: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: modulesUrl,
        id: `${modulesUrl}#webpage`,
        name: "AI Modules for Your Credentialing System | CredFlow AI",
        description:
          "Add AI to the credentialing system you already use: an AI telecaller for payer status calls, an in-browser agent for applications, and a data lake.",
        mainEntity: `${modulesUrl}#software`,
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${modulesUrl}#software`,
        name: "CredFlow AI Modules",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: modulesUrl,
        description:
          "Add CredFlow AI to an existing credentialing system: an AI telecaller for payer status calls, an in-browser agent for applications and CAQH tasks, and an enrollment data lake that reconciles records.",
        featureList: [
          "AI Telecaller – places payer status calls and returns structured answers with transcript and recording",
          "In-Browser Agent – completes enrollment applications and CAQH tasks without sharing portal credentials",
          "Enrollment Data Lake – compares your roster against payer data and returns every mismatch",
        ],
        publisher: publisher(),
        provider: publisher(),
      },
      homeCrumb(`${modulesUrl}#breadcrumb`, "Modules", modulesUrl),
    ],
  },
  innetwork: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: innetworkUrl,
        id: `${innetworkUrl}#webpage`,
        name: "InNetwork.ai — Provider Network Lookup | CredFlow AI",
        description:
          "Enter an NPI. InNetwork.ai tells you where that provider likely appears in-network across supported payers.",
        mainEntity: `${innetworkUrl}#app`,
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${innetworkUrl}#app`,
        name: "InNetwork.ai",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: innetworkUrl,
        description:
          "Enter an NPI and InNetwork.ai shows where that provider likely appears in-network across supported payers. Results are estimates and do not confirm network participation.",
        featureList: ["NPI-based search", "Multi-payer results"],
        offers: {
          "@type": "Offer",
          name: "Free",
          price: "0",
          priceCurrency: "USD",
          description: "Limited lookups per month, no credit card required",
        },
        publisher: publisher(),
        provider: publisher(),
      },
      homeCrumb(`${innetworkUrl}#breadcrumb`, "InNetwork.ai", innetworkUrl),
    ],
  },
  payers: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: payersUrl,
        id: `${payersUrl}#webpage`,
        name: "Payer Directory Auditor | CredFlow AI",
        description:
          "Payer directory auditing for health plans. CredFlow compares enrollment records against payer-side data.",
        mainEntity: `${payersUrl}#service`,
      }),
      {
        "@type": "Service",
        "@id": `${payersUrl}#service`,
        name: "Payer Directory Auditor",
        serviceType: "Provider directory auditing",
        provider: publisher(),
        areaServed: { "@type": "Country", name: "United States" },
        audience: { "@type": "Audience", audienceType: "Health plans" },
        description:
          "CredFlow AI continuously audits a health plan's provider directory against enrollment records, flags errors such as wrong phone numbers, outdated locations and network mismatches, and produces attestation-ready reports.",
      },
      homeCrumb(`${payersUrl}#breadcrumb`, "Payer Directory Auditor", payersUrl),
    ],
  },
  customers: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: customersUrl,
        id: `${customersUrl}#webpage`,
        name: "Who We Help: Credentialing & Enrollment Teams | CredFlow AI",
        description:
          "See how hospitals, physician groups, telehealth and RCM teams use CredFlow AI to clear the credentialing and enrollment backlog and get providers billable.",
      }),
      homeCrumb(`${customersUrl}#breadcrumb`, "Who We Help", customersUrl),
    ],
  },
  resources: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${resourcesUrl}#webpage`,
        url: resourcesUrl,
        name: "Credentialing & Payer Enrollment Guides | CredFlow AI",
        description:
          "Practical guides on credentialing, payer enrollment, and the operations behind getting providers billable.",
        isPartOf: websiteRef(),
        publisher: publisher(),
        inLanguage: "en-US",
        mainEntity: { "@id": `${resourcesUrl}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${resourcesUrl}#list`,
        name: "CredFlow AI guides and case studies",
        itemListElement: [
          ["https://www.credflow.ai/credentialing-terms", "Healthcare Credentialing Terms: A Practical Guide for Providers"],
          ["https://www.credflow.ai/caqh-credentialing-enrollment", "How CAQH Credentialing Really Fits Into Provider Enrollment & Compliance"],
          ["https://www.credflow.ai/choosing-credentialing-software", "Medical Credentialing Services - How to Choose the Right Credentialing Software"],
          ["https://www.credflow.ai/delegated-vs-non-delegated", "Delegated vs. Non-Delegated Credentialing — Comparison and Requirement"],
          ["https://www.credflow.ai/payer-enrollment-roles", "Payer Enrollment vs Medical Credentialing Specialist: Which Job Is Actually Harder?"],
          ["https://www.credflow.ai/provider-enrollment-guide", "Provider Enrollment and Credentialing Services — Step-by-Step Guide"],
          ["https://www.credflow.ai/medicaid-provider-enrollment", "Medicaid Provider Enrollment - A Practical Guide"],
          ["https://www.credflow.ai/specialty-credentialing-services", "Specialty Credentialing Services — Dental, Mental, Physician, and More"],
          ["https://www.credflow.ai/credentialing-specialist-role", "Certified Provider Credentialing Specialist: How the Role Evolved"],
          ["https://www.credflow.ai/case-study-telehealth-audit", "Auditing every payer enrollment for a 4,000-provider telehealth network"],
          ["https://www.credflow.ai/case-study-credentialing-consultancy", "Scaling payer follow-up without scaling headcount"],
        ].map(([url, name], index) => ({
          "@type": "ListItem",
          position: index + 1,
          url,
          name,
        })),
      },
      homeCrumb(`${resourcesUrl}#breadcrumb`, "Resources", resourcesUrl),
    ],
  },
  demo: {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: demoUrl,
        id: `${demoUrl}#webpage`,
        name: "Book a Credentialing Software Demo | CredFlow AI",
        description:
          "Book a demo and see how CredFlow AI's agents handle payer calls, enrollment applications and CAQH updates inside your own credentialing workflow.",
      }),
      homeCrumb(`${demoUrl}#breadcrumb`, "Book a Demo", demoUrl),
    ],
  },
  "case-study-telehealth-audit": articlePage({
    slug: "case-study-telehealth-audit",
    name: "Telehealth Payer Enrollment Audit Case Study | CredFlow AI",
    description:
      "A 4,000-provider telehealth network checked about 6,400 payer enrollments in 8 days with CredFlow AI: 22% needed fixes, tied to $1M+ in claims.",
    headline: "Auditing every payer enrollment for a 4,000-provider telehealth network",
    articleDescription:
      "How a national telehealth company used CredFlow AI's enrollment data lake to audit about 6,400 payer enrollment records in eight days and found discrepancies in 22% of them.",
    date: CASE_STUDY_DATE,
    section: "Case study",
    crumbParent: ["Who We Help", customersUrl],
  }),
  "case-study-credentialing-consultancy": articlePage({
    slug: "case-study-credentialing-consultancy",
    name: "Credentialing Consultancy Case Study | CredFlow AI",
    description:
      "How a credentialing consultancy with 3,000 providers used CredFlow AI's telecaller and data lake to raise payer call success from 65% to 85%.",
    headline: "Scaling payer follow-up without scaling headcount",
    articleDescription:
      "How a credentialing consultancy with 3,000 providers used CredFlow AI's telecaller and data lake to lift payer call success from 65% to 85% and catch data drift in 17% of records.",
    date: CASE_STUDY_DATE,
    section: "Case study",
    crumbParent: ["Who We Help", customersUrl],
  }),
  "credentialing-terms": articlePage({
    slug: "credentialing-terms",
    name: "Healthcare Credentialing Terms Glossary | CredFlow AI",
    description:
      "Healthcare credentialing terms explained in plain English, from primary source verification and CAQH to payer enrollment, delegation and revalidation.",
    headline: "Healthcare Credentialing Terms: A Practical Guide for Providers",
    articleDescription:
      "Understand key credentialing terms with this practical field guide for healthcare professionals. Learn definitions, workflows, and essential concepts.",
    date: "2025-11-26",
  }),
  "caqh-credentialing-enrollment": articlePage({
    slug: "caqh-credentialing-enrollment",
    name: "How CAQH Fits Into Provider Enrollment | CredFlow AI",
    description:
      "How CAQH fits into credentialing and payer enrollment: building the profile, authorizing payers, attestation, and keeping provider data current.",
    headline: "How CAQH Credentialing Really Fits Into Provider Enrollment & Compliance",
    articleDescription:
      "Understand how CAQH credentialing supports provider enrollment and compliance. Learn why CAQH providers and healthcare organizations rely on CAQH credentialing.",
    date: "2025-11-15",
  }),
  "choosing-credentialing-software": articlePage({
    slug: "choosing-credentialing-software",
    name: "How to Choose Credentialing Software | CredFlow AI",
    description:
      "What to look for in credentialing software: provider records, workflow and enrollment tracking, automation, audit reporting and questions for vendors.",
    headline: "Medical Credentialing Services - How to Choose the Right Credentialing Software",
    articleDescription:
      "Learn how to choose the right credentialing software for your medical credentialing services. Compare features, automation, compliance tools, and integration.",
    date: "2025-11-07",
  }),
  "delegated-vs-non-delegated": articlePage({
    slug: "delegated-vs-non-delegated",
    name: "Delegated vs Non-Delegated Credentialing | CredFlow AI",
    description:
      "Delegated vs non-delegated credentialing compared: who does the credentialing work, what delegation requires, its benefits, and how to choose.",
    headline: "Delegated vs. Non-Delegated Credentialing — Comparison and Requirement",
    articleDescription:
      "Understand the differences between delegated and non-delegated credentialing, including key requirements, timelines, and compliance advantages for healthcare providers.",
    date: "2025-10-28",
  }),
  "payer-enrollment-roles": articlePage({
    slug: "payer-enrollment-roles",
    name: "Payer Enrollment vs Credentialing Specialist | CredFlow AI",
    description:
      "Payer enrollment specialist vs medical credentialing specialist: what each role does day to day, how the jobs differ, and where the two overlap.",
    headline: "Payer Enrollment vs Medical Credentialing Specialist: Which Job Is Actually Harder?",
    articleDescription:
      "Payer enrollment vs. medical credentialing specialist: which role is more demanding? Explore the responsibilities, timelines, challenges, and career paths.",
    date: "2025-10-14",
  }),
  "provider-enrollment-guide": articlePage({
    slug: "provider-enrollment-guide",
    name: "Provider Enrollment & Credentialing Guide | CredFlow AI",
    description:
      "A step-by-step guide to provider enrollment: preparing your information, submitting through PECOS, effective dates and billing, and ongoing upkeep.",
    headline: "Provider Enrollment and Credentialing Services — Step-by-Step Guide",
    articleDescription:
      "A complete step-by-step guide to provider enrollment and credentialing services. Explore workflows, key requirements, and provider data management.",
    date: "2025-10-05",
  }),
  "medicaid-provider-enrollment": articlePage({
    slug: "medicaid-provider-enrollment",
    name: "Medicaid Provider Enrollment Guide | CredFlow AI",
    description:
      "How Medicaid provider enrollment works: your state program, the enrollment packet, screening, revalidation, and how to prevent common delays.",
    headline: "Medicaid Provider Enrollment - A Practical Guide",
    articleDescription:
      "Get a clear, step-by-step guide to Medicaid provider enrollment. Learn the requirements, key documents, and tips that make for a smooth, error-free enrollment.",
    date: "2025-09-30",
  }),
  "specialty-credentialing-services": articlePage({
    slug: "specialty-credentialing-services",
    name: "Specialty Credentialing: Dental, Mental Health | CredFlow AI",
    description:
      "How credentialing differs by specialty, including medical, behavioral health, dental and vision networks, and how to track each product line.",
    headline: "Specialty Credentialing Services — Dental, Mental, Physician, and More",
    articleDescription:
      "Explore specialty credentialing services for dental, mental health, physician, and anesthesia providers. Improve accuracy and speed with secure physician credentialing.",
    date: "2025-09-26",
  }),
  "credentialing-specialist-role": articlePage({
    slug: "credentialing-specialist-role",
    name: "Credentialing Specialist Role Explained | CredFlow AI",
    description:
      "How the certified provider credentialing specialist role has changed, from medical staff offices to enrollment, certifications and automation.",
    headline: "Certified Provider Credentialing Specialist: How the Role Evolved",
    articleDescription:
      "Learn how the Certified Provider Credentialing Specialist role has changed with new regulations, automation, and the industry demands shaping modern credentialing.",
    date: "2025-09-12",
  }),
  "privacy-policy": {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: "https://www.credflow.ai/privacy-policy",
        id: "https://www.credflow.ai/privacy-policy#webpage",
        name: "Privacy Policy | CredFlow AI",
        description: "CredFlow AI Privacy Policy - How we collect, use, and protect your information.",
      }),
      homeCrumb(
        "https://www.credflow.ai/privacy-policy#breadcrumb",
        "Privacy Policy",
        "https://www.credflow.ai/privacy-policy"
      ),
    ],
  },
  "terms-and-conditions": {
    "@context": "https://schema.org",
    "@graph": [
      webPage({
        url: "https://www.credflow.ai/terms-and-conditions",
        id: "https://www.credflow.ai/terms-and-conditions#webpage",
        name: "Terms & Conditions | CredFlow AI",
        description:
          "CredFlow AI Terms and Conditions - Read our terms of service for using our credentialing platform.",
      }),
      homeCrumb(
        "https://www.credflow.ai/terms-and-conditions#breadcrumb",
        "Terms & Conditions",
        "https://www.credflow.ai/terms-and-conditions"
      ),
    ],
  },
};

export const faqSchema = {
  software: faqPage(softwareFaqs),
  services: faqPage(servicesFaqs),
};
