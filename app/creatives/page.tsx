import type { Metadata } from "next";
import SiteHeader from "@/components/site-chrome/SiteHeader";
import SiteFooter from "@/components/site-chrome/SiteFooter";
import { SITE_URL } from "@/lib/site";
import { PORTFOLIO_CREATIVES, byId } from "@/lib/creatives";
import { JsonLd, ORG_ID, organization } from "@/lib/schema";
import CreativesGallery from "./CreativesGallery";
import "./creatives.css";

const title = "Ad Creative Portfolio: Meta Ads We've Made | Acquirely";
const description =
  "Statics, UGC, motion and AI video ads we've made for D2C, ecommerce and lead-gen brands. Every creative is built to test a new idea on Meta.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/creatives" },
  openGraph: {
    type: "website",
    url: "/creatives",
    title,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Acquirely ad creative portfolio" }],
  },
};

const PAGE = `${SITE_URL}/creatives`;
const creatives = PORTFOLIO_CREATIVES.map(byId);
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "CollectionPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "Ad creative portfolio",
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: creatives.length,
        itemListElement: creatives.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item:
            c.kind === "video"
              ? { "@type": "VideoObject", name: c.alt, thumbnailUrl: `${SITE_URL}${c.poster}`, embedUrl: `https://fast.wistia.net/embed/iframe/${c.wistia}`}
              : { "@type": "ImageObject", name: c.alt, contentUrl: `${SITE_URL}${c.src}` },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Creatives", item: PAGE },
      ],
    },
  ],
};

export default function CreativesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader themed />
      <CreativesGallery />
      <SiteFooter themed />
    </>
  );
}
