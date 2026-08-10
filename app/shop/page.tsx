import Image from "next/image";
import { getListings, type EbayListing } from "@/lib/ebay";

export const revalidate = 3600; // refetch from eBay at most once an hour

export default async function Shop() {
  let listings: EbayListing[] = [];
  let error = false;

  try {
    listings = await getListings();
  } catch (e) {
    console.error("Failed to load eBay listings:", e);
    error = true;
  }

  return (
    <main className="relative min-h-screen w-full bg-neutral-950">
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-8 pb-16">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">The Vault Shop</h1>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Graded cards, sealed product, and more — all listed on eBay.
          </p>
        </header>

        {error && (
          <div className="rounded-xl border border-white/10 bg-black/40 p-6 text-center">
            <p className="text-zinc-300">
              Couldn&apos;t load listings right now.
            </p>
            <a
              href="https://www.ebay.co.uk/usr/juginsvault"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-semibold text-pink-400 hover:text-pink-300"
            >
              Browse the store on eBay →
            </a>
          </div>
        )}

        {!error && listings.length === 0 && (
          <p className="text-center text-zinc-400">No listings available right now.</p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((item) => (
            <a
              key={item.itemId}
              href={item.itemWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm transition-all duration-150 hover:border-white/25 hover:scale-[1.02]"
            >
              <div className="relative aspect-square w-full bg-neutral-900">
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <h2 className="line-clamp-2 text-sm font-semibold text-white">
                  {item.title}
                </h2>

                <div className="mt-auto flex items-baseline justify-between">
                  <span className="text-lg font-bold text-green-400">
                    £{item.price}
                  </span>
                  {item.condition && (
                    <span className="text-xs text-zinc-400">{item.condition}</span>
                  )}
                </div>

                {item.shippingCost === "0.00" && (
                  <span className="text-xs text-zinc-500">Free postage</span>
                )}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.ebay.co.uk/usr/juginsvault"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl border border-white/10 bg-black/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-black/55"
          >
            View full store on eBay
          </a>
        </div>
      </div>
    </main>
  );
}