import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jugin | Links",
  description: "All of Jugin's social links in one place.",
  // openGraph: {
  //   title: "Jugin | Links",
  //   description: "All of Jugin's social links in one place.",
  //   images: ["/og-image.png"], // place this in /public
  // },
};

export default function LinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}