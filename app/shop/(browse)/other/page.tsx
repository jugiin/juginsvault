import { getListings, byGroup } from "@/lib/ebay";
import ListingsGrid from "@/components/shop/ListingsGrid";

export default async function OtherPage() {
  const listings = byGroup(await getListings(), "other");

  return <ListingsGrid title="Other" listings={listings} />;
}
