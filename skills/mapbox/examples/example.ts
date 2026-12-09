export async function forwardGeocode(query: string) {
  const token = process.env.MAPBOX_ACCESS_TOKEN;
  if (!token) throw new Error("Missing MAPBOX_ACCESS_TOKEN");

  const params = new URLSearchParams({
    q: query,
    access_token: token,
    limit: "5",
  });
  const res = await fetch(`https://api.mapbox.com/search/geocode/v6/forward?${params.toString()}`);
  if (!res.ok) throw new Error(`Mapbox geocoding failed: ${res.status}`);
  return res.json();
}
