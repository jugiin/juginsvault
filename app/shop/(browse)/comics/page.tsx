import { getListings, byGroup } from "@/lib/ebay";
import ListingsGrid from "@/components/ListingsGrid";

export default async function ComicsPage() {
  const listings = byGroup(await getListings(), "comics");

  return <ListingsGrid title="Comics" listings={listings} />;
}
