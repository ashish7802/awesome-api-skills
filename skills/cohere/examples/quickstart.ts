import { CohereClientV2 } from "cohere-ai";

const cohere = new CohereClientV2({
  token: process.env.COHERE_API_KEY!,
});

export async function embedAndRerank(query: string, documents: string[]) {
  const embedRes = await cohere.embed({
    model: "embed-v4.0",
    texts: documents,
    inputType: "search_document",
    embeddingTypes: ["float"],
  });

  const rerankRes = await cohere.rerank({
    model: "rerank-v3.5",
    query,
    documents,
    topN: 3,
  });

  return { embeddings: embedRes.embeddings, ranked: rerankRes.results };
}
