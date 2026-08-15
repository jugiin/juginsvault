import { getListings, byGroup } from "@/lib/ebay";
import ListingsGrid from "@/components/shop/ListingsGrid";

export default async function OnePiecePage() {
  const listings = byGroup(await getListings(), "one-piece");

  return <ListingsGrid title="One Piece" listings={listings} showTypeFilter />;
}
