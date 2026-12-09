export async function spawnFlyMachine(appName: string, image: string, region = "iad") {
  const token = process.env.FLY_API_TOKEN;
  if (!token) throw new Error("Missing FLY_API_TOKEN");

  const res = await fetch(`https://api.machines.dev/v1/apps/${appName}/machines`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      region,
      config: {
        image,
        guest: { cpu_kind: "shared", cpus: 1, memory_mb: 256 },
      },
    }),
  });

  if (!res.ok) throw new Error(`Fly Machines API error: ${res.status}`);
  return res.json();
}
