import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jugin | Links",
  description: "All of Jugin's social links in one place.",
  openGraph: {
    title: "Jugin | Links",
    description: "All of Jugin's social links in one place.",
    url: "https://links.juginsvault.com",
    siteName: "Jugin's Vault",
    images: [
      {
        url: "https://links.juginsvault.com/og-links.png",
        width: 1200,
        height: 630,
        alt: "Jugin's Vault — Links",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jugin | Links",
    description: "All of Jugin's social links in one place.",
    images: ["https://links.juginsvault.com/og-links.png"],
  },
};

export default function LinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  <head>
    <meta name="google-site-verification" content="Eew9uht4j8QzcS1mU0vy8DShpJiNoH0r7kyKmRjwGW4" />
  </head>
  return children;
}