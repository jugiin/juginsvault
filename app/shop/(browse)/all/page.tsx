import { getListings } from "@/lib/ebay";
import ListingsGrid from "@/components/ListingsGrid";

export default async function AllPage() {
  const listings = await getListings();

  return <ListingsGrid title="All Listings" listings={listings} />;
}
