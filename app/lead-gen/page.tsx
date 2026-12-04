import type { Metadata } from "next";
import LeadGenLanding from "./LeadGenLanding";
import markup from "./markup";
import { JsonLd, faqsFromHtml, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Lead Generation Agency for Qualified Leads | Acquirely",
  description: "Meta and Google Ads lead generation for education, fintech, real estate and B2B. We optimise for leads your sales team can close, not cheap form fills.",
  alternates: { canonical: "/lead-gen" },
};

const schema = serviceSchema({
  path: "/lead-gen",
  name: "Lead Generation",
  serviceType: "Lead generation with Meta Ads and Google Ads",
  description:
    "Meta and Google Ads lead generation for education, fintech, real estate and B2B businesses, optimised for qualified leads and booked meetings rather than form fills.",
  audience: "Lead-gen and B2B businesses",
  faqs: faqsFromHtml(markup),
});

export default function LeadGenPage() {
  return (
    <>
      <JsonLd data={schema} />
      <LeadGenLanding />
    </>
  );
}
