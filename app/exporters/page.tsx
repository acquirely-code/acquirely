import type { Metadata } from "next";
import ExportersLanding from "./ExportersLanding";
import markup from "./markup";
import { JsonLd, faqsFromHtml, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Export Lead Generation for Indian Manufacturers | Acquirely",
  description:
    "Reach qualified importers, distributors and bulk buyers in your target countries. Digital buyer acquisition for established Indian manufacturers and exporters.",
  alternates: { canonical: "/exporters" },
};

const schema = serviceSchema({
  path: "/exporters",
  name: "Export Buyer Acquisition for Indian Manufacturers",
  serviceType: "B2B lead generation for exporters",
  description:
    "Google, Meta and LinkedIn campaigns that bring qualified international buyer enquiries from importers, distributors and bulk buyers to Indian manufacturers and exporters.",
  audience: "Indian manufacturers and exporters",
  faqs: faqsFromHtml(markup),
});

export default function ExportersPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ExportersLanding />
    </>
  );
}
