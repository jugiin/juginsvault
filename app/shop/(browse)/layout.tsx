import ShopNav from "@/components/shop/ShopNav";
import BrowseBackground from "@/components/backgrounds/BrowseBackground";

export default function BrowseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full bg-neutral-950">
      <BrowseBackground />
      <ShopNav />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
