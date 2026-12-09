export async function purgeCloudflareZoneUrls(zoneId: string, urls: string[]) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) throw new Error("Missing CLOUDFLARE_API_TOKEN");

  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ files: urls }),
  });

  if (!res.ok) {
    throw new Error(`Cloudflare purge failed with status ${res.status}`);
  }
  return res.json();
}
