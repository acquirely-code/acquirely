import type { Metadata } from "next";
import EcommerceThankYou from "./EcommerceThankYou";

export const metadata: Metadata = {
  title: "How TacTow Scaled From ₹12L to ₹24L a Month With Meta Ads | Acquirely",
  description:
    "Your A3 Flywheel playbook is on its way. Meanwhile, see how we scaled TacTow, a D2C puzzle brand, from ₹12 lakh to ₹24 lakh a month with Meta Ads in 90 days.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EcommerceThankYouPage() {
  return <EcommerceThankYou />;
}
