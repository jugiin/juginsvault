import Image from "next/image";
import type { EbayListing } from "@/lib/ebay";

interface ListingCardProps {
  item: EbayListing;
  // Passed to next/image so it can pick a sensible file size for the grid it sits in.
  sizes?: string;
  // Load eagerly. Use for cards above the fold.
  priority?: boolean;
}

// Pulls the short form out of a grader name, e.g. "Ace Grading (Ace)" becomes "Ace".
function shortGrader(grader: string): string {
  return grader.match(/\(([^)]+)\)/)?.[1] ?? grader;
}

// Shortens ebays condition wording to the abbreviation collectors use.
function shortCondition(condition: string): string | null {
  const c = condition.toLowerCase();
  if (c.startsWith("near mint")) return "NM";
  if (c.startsWith("lightly played")) return "LP";
  if (c.startsWith("moderately played")) return "MP";
  if (c.startsWith("heavily played")) return "HP";
  return null;
}

export default function ListingCard({
  item,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
}: ListingCardProps) {
  return (
    <a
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
            sizes={sizes}
            priority={priority}
            className="object-contain"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-xs font-semibold text-white sm:text-sm">
          {item.cardName ?? item.title}
          {item.cardNumber && (item.itemType === "graded" || item.itemType === "raw") && (
            <span className="ml-1 font-normal text-zinc-500">{item.cardNumber}</span>
          )}
        </h3>

        {item.set && (
          <p className="line-clamp-1 text-xs text-zinc-500">{item.set}</p>
        )}

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-2">
          <span className="shrink-0 font-bold text-green-400">£{item.price}</span>

          {item.itemType === "graded" && item.grade && (
            <span className="min-w-0 truncate text-xs text-zinc-400">
              {item.grader ? `${shortGrader(item.grader)} ` : ""}
              {item.grade}
            </span>
          )}

          {item.itemType === "raw" && item.cardCondition && (
            <span className="min-w-0 truncate text-xs text-zinc-400">
              {shortCondition(item.cardCondition) ?? item.cardCondition}
            </span>
          )}

          {item.itemType === "sealed" && (
            <span className="shrink-0 text-xs text-zinc-400">Sealed</span>
          )}
        </div>
      </div>
    </a>
  );
}