/**
 * Google Places API (New) — Text Search
 * Docs: https://developers.google.com/maps/documentation/places/web-service/text-search
 *
 * เราใช้ field mask เพื่อขอเฉพาะข้อมูลที่ต้องใช้ ลดค่าใช้จ่าย
 */

export type Lead = {
  placeId: string;
  name: string;
  address: string;
  phone: string | null;
  website: string | null;
  rating: number | null;
  reviewCount: number | null;
  mapsUri: string;
  lat: number | null;
  lng: number | null;
};

export type SearchParams = {
  query: string;
  region?: string; // e.g. "th"
  minRating?: number; // default 4.0
  minReviews?: number; // default 10
  pageSize?: number; // default 20, max 20
};

type PlacesApiPlace = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  location?: { latitude: number; longitude: number };
};

const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.googleMapsUri",
  "places.location",
].join(",");

export async function searchPlaces(params: SearchParams): Promise<Lead[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_PLACES_API_KEY is not set");

  const minRating = params.minRating ?? 4.0;
  const minReviews = params.minReviews ?? 10;
  const pageSize = Math.min(params.pageSize ?? 20, 20);

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: params.query,
      regionCode: params.region ?? "th",
      pageSize,
      languageCode: "th",
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Google Places API error ${res.status}: ${text}`);
  }

  const data = (await res.json()) as { places?: PlacesApiPlace[] };
  const places = data.places ?? [];

  return places
    .map(toLead)
    .filter((lead) => isQualifiedLead(lead, { minRating, minReviews }));
}

function toLead(p: PlacesApiPlace): Lead {
  return {
    placeId: p.id,
    name: p.displayName?.text ?? "(ไม่มีชื่อ)",
    address: p.formattedAddress ?? "",
    phone: p.nationalPhoneNumber ?? p.internationalPhoneNumber ?? null,
    website: p.websiteUri ?? null,
    rating: p.rating ?? null,
    reviewCount: p.userRatingCount ?? null,
    mapsUri: p.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${p.id}`,
    lat: p.location?.latitude ?? null,
    lng: p.location?.longitude ?? null,
  };
}

/**
 * เกณฑ์ qualified lead:
 *  1. ไม่มี website  (เป้าหมายของเรา)
 *  2. มีเบอร์โทร     (มีช่องทางติดต่อ — บังคับ)
 *  3. rating >= minRating   (ขายดี / รีวิวดี)
 *  4. reviews >= minReviews (active จริง)
 */
export function isQualifiedLead(
  lead: Lead,
  opts: { minRating: number; minReviews: number }
): boolean {
  if (lead.website) return false;
  if (!lead.phone) return false;
  if ((lead.rating ?? 0) < opts.minRating) return false;
  if ((lead.reviewCount ?? 0) < opts.minReviews) return false;
  return true;
}
