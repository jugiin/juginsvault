import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jugin | Shop",
  description: "Graded Pokemon cards, sealed product, and more from Jugin's Vault.",
  alternates: {
    canonical: "https://shop.juginsvault.com",
  },
  openGraph: {
    title: "Jugin | Shop",
    description: "Graded Pokemon cards, sealed product, and more from Jugin's Vault.",
    url: "https://shop.juginsvault.com",
    siteName: "Jugin's Vault",
    images: [
      {
        url: "https://shop.juginsvault.com/og-shop.png",
        width: 1200,
        height: 630,
        alt: "Jugin's Vault — Shop",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jugin | Shop",
    description: "Graded Pokemon cards, sealed product, and more from Jugin's Vault.",
    images: ["https://shop.juginsvault.com/og-shop.png"],
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}