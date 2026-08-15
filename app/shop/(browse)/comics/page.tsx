import { getListings, byGroup } from "@/lib/ebay";
import ListingsGrid from "@/components/shop/ListingsGrid";

export default async function ComicsPage() {
  const listings = byGroup(await getListings(), "comics");

  return <ListingsGrid title="Comics" listings={listings} />;
}
