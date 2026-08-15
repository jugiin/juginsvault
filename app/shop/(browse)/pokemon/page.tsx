import { getListings, byGroup } from "@/lib/ebay";
import ListingsGrid from "@/components/shop/ListingsGrid";

export default async function PokemonPage() {
  const listings = byGroup(await getListings(), "pokemon");

  return <ListingsGrid title="Pokémon" listings={listings} showTypeFilter />;
}
