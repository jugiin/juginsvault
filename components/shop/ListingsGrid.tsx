"use client";

import { useMemo, useState } from "react";
import type { EbayListing, ItemType } from "@/lib/ebay";
import ListingCard from "@/components/shop/ListingCard";

const EBAY_STORE_URL = "https://www.ebay.co.uk/usr/juginsvault";

type SortOption = "newest" | "oldest" | "price-desc" | "price-asc";

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Newest",
  oldest: "Oldest",
  "price-desc": "Price: high to low",
  "price-asc": "Price: low to high",
};

const TYPE_FILTERS: { value: ItemType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "graded", label: "Graded" },
  { value: "raw", label: "Raw" },
  { value: "sealed", label: "Sealed" },
];

interface ListingsGridProps {
  title: string;
  listings: EbayListing[];
  // filters for card listings (graded, raw, sealed)
  showTypeFilter?: boolean;
}

export default function ListingsGrid({
  title,
  listings,
  showTypeFilter = false,
}: ListingsGridProps) {
  const [sort, setSort] = useState<SortOption>("newest");
  const [type, setType] = useState<ItemType | "all">("all");

   // filter products by category first, then sort.
  const visible = useMemo(() => {
    const filtered =
      type === "all" ? listings : listings.filter((l) => l.itemType === type);

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-desc":
          return parseFloat(b.price) - parseFloat(a.price);
        case "price-asc":
          return parseFloat(a.price) - parseFloat(b.price);
        case "oldest":
          return (a.createdAt ?? "").localeCompare(b.createdAt ?? "");
        case "newest":
        default:
          return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
      }
    });
  }, [listings, sort, type]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h1>

      {/* type filter — cards only */}
      {showTypeFilter && (
        <div className="mb-6 flex justify-center gap-2">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setType(f.value)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                type === f.value
                  ? "bg-white text-black"
                  : "border border-white/10 bg-black/40 text-zinc-300 hover:bg-black/60"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* sort + count */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-zinc-500">
          {visible.length} {visible.length === 1 ? "item" : "items"}
        </p>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-zinc-300"
        >
          {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
            <option key={key} value={key} className="bg-neutral-900">
              {SORT_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-black/40 p-8 text-center">
          <p className="text-zinc-300">Nothing listed here right now.</p>
          <a
            href={EBAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-semibold text-pink-400 hover:text-pink-300"
          >
            Browse the store on eBay
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((item, index) => (
            <ListingCard key={item.itemId} item={item} priority={index < 4} />
          ))}
        </div>
      )}
    </div>
  );
}