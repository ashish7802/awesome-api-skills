import { Langfuse } from "langfuse";

const langfuse = new Langfuse({
  publicKey: process.env.LANGFUSE_PUBLIC_KEY!,
  secretKey: process.env.LANGFUSE_SECRET_KEY!,
  baseUrl: process.env.LANGFUSE_BASE_URL || "https://cloud.langfuse.com",
});

export async function traceGeneration(userId: string, prompt: string, output: string) {
  const trace = langfuse.trace({
    name: "support-reply",
    userId,
    metadata: { environment: process.env.NODE_ENV || "production" },
  });

  trace.generation({
    name: "llm-completion",
    model: "gpt-4.1-mini",
    input: prompt,
    output,
  });

  // Critical in serverless functions so buffered events are exported before freeze
  await langfuse.flushAsync();
  return trace.id;
}
