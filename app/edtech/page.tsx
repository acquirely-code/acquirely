import type { Metadata, Viewport } from "next";
import EdTechLanding from "./EdTechLanding";
import { faqs } from "./faqs";
import { JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "School Lead Generation for EdTech Companies | Acquirely",
  description:
    "Stop pitching the front desk. We get principals, directors and trustees booking calls with you, the people who actually sign off.",
  alternates: { canonical: "/edtech" },
};

export const viewport: Viewport = {
  themeColor: "#0F0C29",
  viewportFit: "cover",
};

const schema = serviceSchema({
  path: "/edtech",
  name: "School Lead Generation for EdTech Companies",
  serviceType: "B2B lead generation for EdTech companies selling to schools",
  description:
    "Paid acquisition that gets principals, directors and trustees to book calls with EdTech companies, instead of reaching the school front desk.",
  audience: "EdTech companies selling to schools",
  faqs: faqs.map((f) => ({ q: f.question, a: f.answer })),
});

export default function EdTechPage() {
  return (
    <>
      <JsonLd data={schema} />
      <EdTechLanding />
    </>
  );
}
