"use client";

import { useMemo, useRef, useState } from "react";
import type { EbayListing, ItemType } from "@/lib/ebay";
import ListingCard from "@/components/shop/ListingCard";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const EBAY_STORE_URL = "https://www.ebay.co.uk/usr/juginsvault";

// divisible by 2, 3 and 4 so the last row is never ragged at any breakpoint
const PER_PAGE = 24;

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

// Which page numbers to show. Always the first and last, plus the current page
// and its neighbours; anything skipped becomes an ellipsis.
function pageNumbers(current: number, total: number): (number | "gap")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = new Set<number>([1, total, current]);
  if (current - 1 > 1) pages.add(current - 1);
  if (current + 1 < total) pages.add(current + 1);

  // pad the ends so the row doesn't jump about in width as you page through
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }
  if (current >= total - 2) {
    pages.add(total - 1);
    pages.add(total - 2);
    pages.add(total - 3);
  }

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const out: (number | "gap")[] = [];
  sorted.forEach((page, i) => {
    if (i > 0 && page - sorted[i - 1] > 1) out.push("gap");
    out.push(page);
  });
  return out;
}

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
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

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

  const totalPages = Math.max(1, Math.ceil(visible.length / PER_PAGE));

  // changing the sort or filter reshuffles everything, so page 3 of the old
  // order is meaningless in the new one
  const handleSort = (next: SortOption) => {
    setSort(next);
    setPage(1);
  };

  const handleType = (next: ItemType | "all") => {
    setType(next);
    setPage(1);
  };

  const pageItems = visible.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goTo = (next: number) => {
    setPage(Math.min(Math.max(next, 1), totalPages));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topRef} className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h1>

      {/* type filter, cards only */}
      {showTypeFilter && (
        <div className="mb-6 flex justify-center gap-2">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => handleType(f.value)}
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
          onChange={(e) => handleSort(e.target.value as SortOption)}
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
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {pageItems.map((item, index) => (
              <ListingCard key={item.itemId} item={item} priority={index < 4} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination className="mt-10">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    aria-disabled={page === 1}
                    className={
                      page === 1 ? "pointer-events-none opacity-40" : undefined
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(page - 1);
                    }}
                  />
                </PaginationItem>

                {pageNumbers(page, totalPages).map((p, i) =>
                  p === "gap" ? (
                    <PaginationItem key={`gap-${i}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={p}>
                      <PaginationLink
                        href="#"
                        isActive={p === page}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(p);
                        }}
                      >
                        {p}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    aria-disabled={page === totalPages}
                    className={
                      page === totalPages
                        ? "pointer-events-none opacity-40"
                        : undefined
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(page + 1);
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}