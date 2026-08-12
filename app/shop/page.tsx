import Image from "next/image";
import Link from "next/link";
import { getListings, newest, type EbayListing } from "@/lib/ebay";
import CategoryTile from "@/components/CategoryTile";

export const revalidate = 3600; // refetch from eBay at most once an hour

const EBAY_STORE_URL = "https://www.ebay.co.uk/usr/juginsvault";

const CATEGORIES = [
  {
    href: "/pokemon",
    label: "Pokémon",
    imageSrc: "/tiles/pokemon.webp",
    imageAlt: "Pokémon card back",
    glowClass: "shadow-yellow-400/30",
  },
  {
    href: "/one-piece",
    label: "One Piece",
    imageSrc: "/tiles/one-piece.webp",
    imageAlt: "One Piece card back",
    glowClass: "shadow-red-500/30",
  },
  {
    href: "/comics",
    label: "Comics",
    imageSrc: "/tiles/comics.webp",
    imageAlt: "Comic book",
    glowClass: "shadow-blue-400/30",
  },
  {
    href: "/other",
    label: "Other",
    imageSrc: "/tiles/other.webp",
    imageAlt: "Miscellaneous collectibles",
    glowClass: "shadow-purple-400/30",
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

      {/* HERO */}
      <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden">

        {/* BACKGROUND LAYER */}
        <div className="absolute inset-0 z-0">
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Jugin&apos;s Vault
          </h1>
          <p className="mt-4 text-sm text-zinc-400 sm:text-lg">
            Graded &amp; Raw Cards, Sealed Product, Comics, Collectibles - all listed on eBay
          </p>
        </div>
      </section>

      {/* CATEGORY TILES */}
      <section className="relative z-10 mx-auto w-full max-w-5xl px-4 py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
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
            <a
              key={item.itemId}
              href={item.itemWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/40 transition-all duration-150 hover:border-white/25 hover:scale-[1.02]"
            >
              <div className="relative aspect-square w-full bg-neutral-900">
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-contain"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col gap-1 p-3">
                <h3 className="line-clamp-2 text-xs font-semibold text-white sm:text-sm">
                  {item.cardName ?? item.title}
                </h3>

                {item.set && (
                  <p className="line-clamp-1 text-xs text-zinc-500">{item.set}</p>
                )}

                <div className="mt-auto flex items-baseline justify-between pt-2">
                  <span className="font-bold text-green-400">£{item.price}</span>

                  {item.itemType === "graded" && item.grade && (
                    <span className="text-xs text-zinc-400">
                      {item.grader?.split(" (")[0] ?? "Graded"} {item.grade}
                    </span>
                  )}

                  {item.itemType === "raw" && item.cardCondition && (
                    <span className="text-xs text-zinc-400">{item.cardCondition}</span>
                  )}

                  {item.itemType === "sealed" && (
                    <span className="text-xs text-zinc-400">Sealed</span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* EBAY CTA */}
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