import type { Metadata } from "next";
import HomeLanding from "./HomeLanding";
import markup from "./markup";
import { SITE_URL } from "@/lib/site";
import { JsonLd, ORG_ID, faqPage, faqsFromHtml, organization } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Performance Marketing Agency for D2C & Lead-Gen - Acquirely",
  description: "Acquirely runs your full growth funnel: Meta, Google, landing pages and CRO. 20+ D2C and lead-gen brands, up to 5x revenue in 90 days. Book a free call.",
  alternates: { canonical: "/" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Acquirely",
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    faqPage(faqsFromHtml(markup), `${SITE_URL}/`),
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={schema} />
      <HomeLanding />
    </>
  );
}
