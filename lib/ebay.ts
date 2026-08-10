const EBAY_TOKEN_URL = "https://api.ebay.com/identity/v1/oauth2/token";
const EBAY_SEARCH_URL = "https://api.ebay.com/buy/browse/v1/item_summary/search";

export interface EbayListing {
  itemId: string;
  title: string;
  price: string;
  currency: string;
  imageUrl: string | null;
  itemWebUrl: string;
  condition: string | null;
  categoryName: string | null;
  buyingOptions: string[];
  shippingCost: string | null;
}

// Raw shapes from ebay's response
interface EbayItemSummary {
  itemId: string;
  title: string;
  price?: { value: string; currency: string };
  image?: { imageUrl: string };
  itemWebUrl: string;
  condition?: string;
  categories?: { categoryId: string; categoryName: string }[];
  buyingOptions?: string[];
  shippingOptions?: { shippingCost?: { value: string; currency: string } }[];
}

// upscales ebay response images to fit nicely in our product cards.
function upscaleImage(url: string | undefined): string | null {
  if (!url) return null;
  return url.replace(/s-l\d+\.jpg$/, "s-l800.jpg");
}

// Requests an application access token from ebay.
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
    cache: "no-store", 
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`eBay token request failed (${res.status}): ${body}`);
  }

  const data = await res.json();
  return data.access_token;
}

// Fetches the seller's active listings from ebay's Browse API.
export async function getListings(): Promise<EbayListing[]> {
  const seller = process.env.EBAY_SELLER_USERNAME;
  if (!seller) throw new Error("Missing EBAY_SELLER_USERNAME in environment");

  const token = await getAccessToken();

  const params = new URLSearchParams({
    category_ids: "0",
    filter: `buyingOptions:{AUCTION|FIXED_PRICE},sellers:{${seller}}`,
    limit: "50",
  });

  const res = await fetch(`${EBAY_SEARCH_URL}?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-EBAY-C-MARKETPLACE-ID": "EBAY_GB",
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`eBay search failed (${res.status}): ${body}`);
  }

  const data = await res.json();
  const items: EbayItemSummary[] = data.itemSummaries ?? [];

  return items.map((item) => ({
    itemId: item.itemId,
    title: item.title,
    price: item.price?.value ?? "—",
    currency: item.price?.currency ?? "GBP",
    imageUrl: upscaleImage(item.image?.imageUrl),
    itemWebUrl: item.itemWebUrl,
    condition: item.condition ?? null,
    categoryName: item.categories?.[0]?.categoryName ?? null,
    buyingOptions: item.buyingOptions ?? [],
    shippingCost: item.shippingOptions?.[0]?.shippingCost?.value ?? null,
  }));
}