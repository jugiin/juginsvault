import type { Metadata } from "next";
import SellForm from "@/components/shop/SellForm"

export const metadata: Metadata = {
  title: "Jugin | Sell",
  description:
    "Sell your cards, sealed product and comics to Jugin's Vault. Tell us what you've got and we'll come back with an offer.",
  alternates: {
    canonical: "https://shop.juginsvault.com/sell",
  },
  openGraph: {
    title: "Jugin | Sell",
    description:
      "Sell your cards, sealed product and comics to Jugin's Vault.",
    url: "https://shop.juginsvault.com/sell",
    siteName: "Jugin's Vault",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jugin | Sell",
    description:
      "Sell your cards, sealed product and comics to Jugin's Vault.",
  },
};

export default function SellPage() {
  return <SellForm />;
}