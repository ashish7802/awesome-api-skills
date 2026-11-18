import weaviate from "weaviate-client";

export async function queryWeaviate(collectionName: string, queryText: string) {
  const client = await weaviate.connectToWeaviateCloud(process.env.WEAVIATE_URL!, {
    authCredentials: new weaviate.ApiKey(process.env.WEAVIATE_API_KEY!),
  });
  try {
    const collection = client.collections.get(collectionName);
    const response = await collection.query.nearText(queryText, { limit: 5 });
    return response.objects;
  } finally {
    await client.close();
  }
}
