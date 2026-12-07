// lib/schema.tsx
// Shared JSON-LD for the homepage and service pages. Every page points at one Organization by @id.
import { SITE_URL } from "@/lib/site";

export const ORG_ID = `${SITE_URL}/#organization`;

export const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Acquirely",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/ecommerce/img/01-acquirely-the-science-behind-scale.png`,
  image: `${SITE_URL}/opengraph-image`,
  slogan: "The Science Behind Scale",
  description:
    "Acquirely is a full-funnel growth team in New Delhi that scales D2C ecommerce and lead-generation brands with Meta Ads and Google Ads, using a weekly system called the A3 Flywheel.",
  foundingDate: "2025",
  email: "team@acquirely.in",
  telephone: "+91-7060250253",
  priceRange: "₹₹₹",
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressRegion: "Delhi", addressCountry: "IN" },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United States" },
  ],
  knowsAbout: ["Performance marketing", "Meta Ads", "Google Ads", "D2C ecommerce growth", "Lead generation", "Creative testing", "Conversion rate optimization"],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "team@acquirely.in", telephone: "+91-7060250253", areaServed: ["IN", "CA", "US"] },
  sameAs: [
    "https://www.linkedin.com/company/acquirelydm/",
    "https://www.instagram.com/acquirely.in",
    "https://www.facebook.com/61578312825291/",
    "https://www.youtube.com/@acquirelymedia",
  ],
};

export type Faq = { q: string; a: string };

const stripTags = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

// Pulls Q&As out of the <details><summary>Q</summary><p>A</p></details> FAQ markup the landing pages render.
export function faqsFromHtml(html: string): Faq[] {
  return [...html.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)].map((m) => ({
    q: stripTags(m[1] ?? ""),
    a: stripTags(m[2] ?? ""),
  }));
}

export function faqPage(faqs: Faq[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Schema graph for a service landing page: Service (provided by the Organization), breadcrumb, and FAQPage if any.
export function serviceSchema(opts: { path: string; name: string; serviceType: string; description: string; audience?: string; faqs?: Faq[] }) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: opts.name,
        serviceType: opts.serviceType,
        description: opts.description,
        url,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "India" },
        ...(opts.audience && { audience: { "@type": "Audience", audienceType: opts.audience } }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: opts.name, item: url },
        ],
      },
      ...(opts.faqs?.length ? [faqPage(opts.faqs, url)] : []),
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
