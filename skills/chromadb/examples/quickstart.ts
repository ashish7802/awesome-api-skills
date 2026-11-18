import { ChromaClient } from "chromadb";

const client = new ChromaClient({
  path: process.env.CHROMA_URL || "http://localhost:8000",
});

export async function upsertAndQueryDocs(
  tenantId: string,
  docs: Array<{ id: string; text: string; embedding: number[] }>,
  queryEmbedding: number[],
) {
  const collection = await client.getOrCreateCollection({
    name: "knowledge_base",
    metadata: { "hnsw:space": "cosine" },
  });

  await collection.upsert({
    ids: docs.map((d) => d.id),
    documents: docs.map((d) => d.text),
    embeddings: docs.map((d) => d.embedding),
    metadatas: docs.map(() => ({ tenantId })),
  });

  return collection.query({
    queryEmbeddings: [queryEmbedding],
    nResults: 5,
    where: { tenantId },
  });
}
