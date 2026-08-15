import Link from "next/link";
import { getListings, newest, type EbayListing } from "@/lib/ebay";
import CategoryTile from "@/components/shop/CategoryTile";
import ListingCard from "@/components/shop/ListingCard";
import Aurora from "@/components/backgrounds/Aurora";

const EBAY_STORE_URL = "https://www.ebay.co.uk/usr/juginsvault";

const CATEGORIES = [
  {
    href: "/pokemon",
    label: "Pokémon",
    imageSrc: "/tiles/pokemon.webp",
    imageAlt: "Pokémon card back",
  },
  {
    href: "/one-piece",
    label: "One Piece",
    imageSrc: "/tiles/one-piece.webp",
    imageAlt: "One Piece card back",
  },
  {
    href: "/comics",
    label: "Comics",
    imageSrc: "/tiles/comics.webp",
    imageAlt: "Comic book",
  },
  {
    href: "/other",
    label: "Other",
    imageSrc: "/tiles/other.webp",
    imageAlt: "Miscellaneous collectibles",
  },
];

export default async function Shop() {
  let listings: EbayListing[] = [];
  let error = false;

  try {
    listings = await getListings();
  } catch (e) {
    console.error("Failed to load eBay listings:", e);
    error = true;
  }

  const recent = newest(listings, 4);

  return (
    <main className="relative min-h-screen w-full bg-neutral-950">
      {/* BACKGROUND LAYER */}
      <div className="fixed inset-0 z-0">
        <Aurora
          colorStops={["#4ef233", "#ff32fd", "#66f9f7"]}
          blend={1}
          amplitude={0.5}
          speed={0.5}
        />
      </div>
      {/* HERO + CATEGORY TILES */}
      <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-20 pb-12 sm:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
            Jugin&apos;s Vault
          </h1>
          <p className="mt-5 text-sm text-zinc-400 sm:mt-6 sm:text-lg">
            Graded &amp; Raw Cards, Sealed Product, Comics, Collectibles — all listed on eBay
          </p>
        </div>

        <h2 className="mt-12 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:mt-16 sm:text-sm">
          shop by category
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <CategoryTile key={cat.href} {...cat} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/all"
            className="inline-block rounded-xl border border-white/10 bg-black/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-black/60"
          >
            Browse all listings
          </Link>
        </div>
      </section>

      {/* NEW LISTINGS */}
      <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-12">
        <h2 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
          New in
        </h2>

        {error && (
          <p className="text-center text-zinc-400">
            Couldn&apos;t load listings right now.
          </p>
        )}

        {!error && recent.length === 0 && (
          <p className="text-center text-zinc-400">No listings available right now.</p>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {recent.map((item) => (
            <ListingCard
              key={item.itemId}
              item={item}
              sizes="(max-width: 640px) 50vw, 25vw"
            />
          ))}
        </div>
      </section>

      {/* EBAY STORE LINK */}
      <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 text-center">
        <a
          href={EBAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl border border-white/10 bg-black/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-black/60"
        >
          View full store on eBay
        </a>
      </section>
    </main>
  );
}