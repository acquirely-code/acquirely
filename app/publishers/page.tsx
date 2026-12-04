import type { Metadata } from "next";
import PublishersLanding from "./PublishersLanding";
import markup from "./markup";
import { JsonLd, faqsFromHtml, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "School Lead Generation for Book Publishers | Acquirely",
  description:
    "Stop selling books one school visit at a time. Get school decision-makers to book calls with you — right when they choose next year's curriculum.",
  alternates: { canonical: "/publishers" },
};

const schema = serviceSchema({
  path: "/publishers",
  name: "School Lead Generation for Education Publishers",
  serviceType: "B2B lead generation for education publishers",
  description:
    "Meta and Google Ads campaigns that get school decision-makers to book calls with education and book publishers, timed to curriculum buying season.",
  audience: "K-12 education and book publishers",
  faqs: faqsFromHtml(markup),
});

export default function PublishersPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PublishersLanding />
    </>
  );
}
