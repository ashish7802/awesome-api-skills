export async function createDroplet(name: string, region = "nyc3", size = "s-1vcpu-1gb") {
  const token = process.env.DIGITALOCEAN_ACCESS_TOKEN;
  if (!token) throw new Error("Missing DIGITALOCEAN_ACCESS_TOKEN");

  const response = await fetch("https://api.digitalocean.com/v2/droplets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      region,
      size,
      image: "ubuntu-24-04-x64",
      monitoring: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`DigitalOcean API error: ${response.status}`);
  }
  return response.json();
}
