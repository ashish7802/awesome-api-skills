export async function listRailwayProjects() {
  const token = process.env.RAILWAY_API_TOKEN;
  if (!token) throw new Error("Missing RAILWAY_API_TOKEN");

  const res = await fetch("https://backboard.railway.app/graphql/v2", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: "{ projects { edges { node { id name updatedAt } } } }",
    }),
  });

  if (!res.ok) throw new Error(`Railway GraphQL error: ${res.status}`);
  return res.json();
}
