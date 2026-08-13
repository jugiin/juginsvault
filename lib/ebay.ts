const EBAY_TOKEN_URL = "https://api.ebay.com/identity/v1/oauth2/token";
const EBAY_SEARCH_URL = "https://api.ebay.com/buy/browse/v1/item_summary/search";
const EBAY_ITEM_URL = "https://api.ebay.com/buy/browse/v1/item";
import { cacheLife } from "next/cache";

// ebay store categories, set manually on each listing.
export type StoreCategory =
  | "Pokemon Singles"
  | "Pokemon Sealed"
  | "One Piece Singles"
  | "One Piece Sealed"
  | "Comics"
  | "Other";

// top level groups used for the shops category routes.
export type CategoryGroup = "pokemon" | "one-piece" | "comics" | "other";

// sub filter used on pokemon and one piece card routes.
export type ItemType = "graded" | "raw" | "sealed";

// a single ebay listing, formatted for the shop pages.
export interface EbayListing {
  itemId: string;
  title: string;
  price: string;
  currency: string;
  imageUrl: string | null;
  itemWebUrl: string;
  condition: string | null;
  storeCategory: StoreCategory | null;
  group: CategoryGroup;
  itemType: ItemType | null;
  cardName: string | null;
  set: string | null;
  language: string | null;
  rarity: string | null;
  grade: string | null;
  grader: string | null;
  cardCondition: string | null;
  createdAt: string | null;
  freeShipping: boolean;
  cardNumber: string | null;
}

// a detail tag on a listing, like "year: 2025" or "language: japanese".
interface EbayAspect {
  name: string;
  value: string;
}

// card condition info, like "grade: 10" or "condition: near mint".
interface EbayConditionDescriptor {
  name: string;
  values: { content: string; additionalInfo?: string[] }[];
}

// the fields from ebays response that we need.
interface EbayItemDetail {
  itemId: string;
  title: string;
  price?: { value: string; currency: string };
  image?: { imageUrl: string };
  itemWebUrl: string;
  condition?: string;
  conditionDescriptors?: EbayConditionDescriptor[];
  categoryPath?: string;
  itemCreationDate?: string;
  localizedAspects?: EbayAspect[];
  shippingOptions?: { shippingCost?: { value: string } }[];
}


// Requests an application access token from ebay.
// Tokens last roughly two hours. We request a fresh one per fetch, which revalidates hourly.
async function getAccessToken(): Promise<string> {
  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Missing EBAY_CLIENT_ID or EBAY_CLIENT_SECRET in environment");
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const res = await fetch(EBAY_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${credentials}`,
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "https://api.ebay.com/oauth/api_scope",
    }),
  });

  if (!res.ok) {
    throw new Error(`eBay token request failed (${res.status}): ${await res.text()}`);
  }

  return (await res.json()).access_token;
}


// Reads a named aspect out of ebays localizedAspects array.
function aspect(aspects: EbayAspect[] | undefined, name: string): string | null {
  return aspects?.find((a) => a.name === name)?.value ?? null;
}


// Reads a named condition descriptor.
// Graded cards return grader / grade / certification number.
// Raw cards return card condition.
function descriptor(
  descriptors: EbayConditionDescriptor[] | undefined,
  name: string
): string | null {
  return descriptors?.find((d) => d.name === name)?.values[0]?.content ?? null;
}


// Maps a Store Category to the top level group.
function toGroup(category: StoreCategory | null): CategoryGroup {
  if (!category) return "other";
  if (category.startsWith("Pokemon")) return "pokemon";
  if (category.startsWith("One Piece")) return "one-piece";
  if (category === "Comics") return "comics";
  return "other";
}


// Derives the sub filter type for card listings.
// Returns null for comics and miscellaneous, where the filter doesn't apply.
function toItemType(
  category: StoreCategory | null,
  condition: string | null
): ItemType | null {
  if (!category) return null;
  if (category.endsWith("Sealed")) return "sealed";
  if (category.endsWith("Singles")) {
    return condition === "Graded" ? "graded" : "raw";
  }
  return null;
}


// fetches all the full details of a given item.
async function getItemDetail(
  itemId: string,
  token: string
): Promise<EbayListing | null> {
  try {
    const res = await fetch(`${EBAY_ITEM_URL}/${encodeURIComponent(itemId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "X-EBAY-C-MARKETPLACE-ID": "EBAY_GB",
      },
    });

    if (!res.ok) {
      console.warn(`Skipping item ${itemId}: eBay returned ${res.status}`);
      return null;
    }

    const item: EbayItemDetail = await res.json();
    const aspects = item.localizedAspects;
    const descriptors = item.conditionDescriptors;

    const storeCategory = aspect(aspects, "Store Category") as StoreCategory | null;
    const condition = item.condition ?? null;

    return {
      itemId: item.itemId,
      title: item.title,
      price: item.price?.value ?? "—",
      currency: item.price?.currency ?? "GBP",
      imageUrl: item.image?.imageUrl ?? null,
      itemWebUrl: item.itemWebUrl,
      condition,
      storeCategory,
      group: toGroup(storeCategory),
      itemType: toItemType(storeCategory, condition),
      cardName: aspect(aspects, "Card Name"),
      set: aspect(aspects, "Set"),
      language: aspect(aspects, "Language"),
      rarity: aspect(aspects, "Rarity"),
      grade: descriptor(descriptors, "Grade") ?? aspect(aspects, "Grade"),
      grader: descriptor(descriptors, "Professional Grader"),
      cardCondition: descriptor(descriptors, "Card Condition"),
      createdAt: item.itemCreationDate ?? null,
      freeShipping: item.shippingOptions?.[0]?.shippingCost?.value === "0.00",
      cardNumber: aspect(aspects, "Card Number"),
    };
  } catch (e) {
    console.warn(`Skipping item ${itemId}:`, e);
    return null;
  }
}


// A function that firstly fetches all of the seller's active listings. 
// Then uses the ID of each item to fetch details for each listing. 
export async function getListings(): Promise<EbayListing[]> {
  'use cache'
  cacheLife('hours')
  const seller = process.env.EBAY_SELLER_USERNAME;
  if (!seller) throw new Error("Missing EBAY_SELLER_USERNAME in environment");

  const token = await getAccessToken();

  const params = new URLSearchParams({
    category_ids: "0",
    filter: `buyingOptions:{AUCTION|FIXED_PRICE},sellers:{${seller}}`,
    limit: "100",
  });

  const res = await fetch(`${EBAY_SEARCH_URL}?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-EBAY-C-MARKETPLACE-ID": "EBAY_GB",
    },
  });

  if (!res.ok) {
    throw new Error(`eBay search failed (${res.status}): ${await res.text()}`);
  }

  const data = await res.json();
  const summaries: { itemId: string }[] = data.itemSummaries ?? [];

  const details = await Promise.all(
    summaries.map((s) => getItemDetail(s.itemId, token))
  );

  return details.filter((item): item is EbayListing => item !== null);
}

// function to filter by item category.
export function byGroup(
  listings: EbayListing[],
  group: CategoryGroup
): EbayListing[] {
  return listings.filter((l) => l.group === group);
}

// function to return latest listings, to be displayed at bottom of landing page.
export function newest(listings: EbayListing[], count: number): EbayListing[] {
  return [...listings]
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
    .slice(0, count);
}