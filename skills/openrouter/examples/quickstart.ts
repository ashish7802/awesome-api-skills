export interface OpenRouterMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function callOpenRouter(messages: OpenRouterMessage[]) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("Missing OPENROUTER_API_KEY");

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.APP_URL || "https://example.com",
      "X-OpenRouter-Title": process.env.APP_NAME || "My App",
    },
    body: JSON.stringify({
      models: ["anthropic/claude-sonnet-4", "openai/gpt-4.1-mini"],
      messages,
      max_tokens: 1024,
      provider: { data_collection: "deny" },
    }),
    signal: AbortSignal.timeout(30_000),
  });

  if (res.status === 402) {
    throw new Error("OpenRouter credits exhausted (HTTP 402).");
  }
  if (!res.ok) {
    throw new Error(`OpenRouter HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}
