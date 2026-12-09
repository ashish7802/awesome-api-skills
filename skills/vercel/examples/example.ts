export async function listVercelDeployments(projectId: string) {
  const token = process.env.VERCEL_TOKEN;
  if (!token) throw new Error("Missing VERCEL_TOKEN");

  const params = new URLSearchParams({ projectId, limit: "10" });
  const res = await fetch(`https://api.vercel.com/v6/deployments?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error(`Vercel API error: ${res.status}`);
  return res.json();
}
