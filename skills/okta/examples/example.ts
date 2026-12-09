export async function listOktaUsers(searchQuery: string) {
  const domain = process.env.OKTA_DOMAIN;
  const token = process.env.OKTA_API_TOKEN;
  if (!domain || !token) throw new Error("Missing OKTA_DOMAIN or OKTA_API_TOKEN");

  const params = new URLSearchParams({ search: searchQuery, limit: "25" });
  const res = await fetch(`https://${domain}/api/v1/users?${params.toString()}`, {
    headers: {
      Authorization: `SSWS ${token}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`Okta API error: ${res.status}`);
  return res.json();
}
