import type { Metadata } from "next";
import EcommerceLanding from "./EcommerceLanding";
import markup from "./markup";
import { JsonLd, faqsFromHtml, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Meta Ads Agency for D2C & Ecommerce Brands | Acquirely",
  description:
    "How 20+ D2C and ecommerce brands scaled Meta Ads profitably after Andromeda with Acquirely's A3 Flywheel. 5x revenue, ROAS 2.7 → 4.2, month-to-month.",
  alternates: { canonical: "/ecommerce" },
};

const schema = serviceSchema({
  path: "/ecommerce",
  name: "D2C & Ecommerce Growth",
  serviceType: "Meta Ads and Google Ads management for D2C and ecommerce brands",
  description:
    "Full-funnel paid growth for D2C and ecommerce brands: Meta and Google Ads, creative testing, landing pages and CRO, run on the A3 Flywheel and measured on revenue and ROAS.",
  audience: "D2C and ecommerce brands",
  faqs: faqsFromHtml(markup),
});

export default function EcommercePage() {
  return (
    <>
      <JsonLd data={schema} />
      <EcommerceLanding />
    </>
  );
}
