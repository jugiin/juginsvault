import ShopNav from "@/components/ShopNav";

export default function BrowseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-neutral-950">
      <ShopNav />
      {children}
    </div>
  );
}
