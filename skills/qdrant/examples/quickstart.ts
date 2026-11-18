import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
  url: process.env.QDRANT_URL!,
  apiKey: process.env.QDRANT_API_KEY,
});

export async function searchVectors(collection: string, vector: number[], limit = 5) {
  const exists = await client.collectionExists(collection);
  if (!exists.exists) {
    await client.createCollection(collection, {
      vectors: { size: vector.length, distance: "Cosine" },
    });
  }
  return client.search(collection, {
    vector,
    limit,
    with_payload: true,
  });
}
