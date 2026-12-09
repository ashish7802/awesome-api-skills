export async function triggerRenderDeploy(serviceId: string, clearCache = false) {
  const apiKey = process.env.RENDER_API_KEY;
  if (!apiKey) throw new Error("Missing RENDER_API_KEY");

  const res = await fetch(`https://api.render.com/v1/services/${serviceId}/deploys`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ clearCache: clearCache ? "clear" : "do_not_clear" }),
  });

  if (!res.ok) throw new Error(`Render deploy error: ${res.status}`);
  return res.json();
}
