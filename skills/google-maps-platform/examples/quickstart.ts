export function assertSafeFieldMask(fields: string[]): string {
  if (!fields.length) {
    throw new Error("X-Goog-FieldMask requires at least one explicit field.");
  }
  if (fields.some((f) => f.trim() === "*")) {
    throw new Error("Wildcard X-Goog-FieldMask (*) is forbidden in production due to SKU billing impact.");
  }
  return fields.map((f) => f.trim()).join(",");
}

export async function searchPlaces(textQuery: string) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) throw new Error("Missing GOOGLE_MAPS_API_KEY");

  const fieldMask = assertSafeFieldMask([
    "places.id",
    "places.displayName",
    "places.formattedAddress",
    "places.location",
  ]);

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": fieldMask,
    },
    body: JSON.stringify({ textQuery, maxResultCount: 5 }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`Google Places API HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}
