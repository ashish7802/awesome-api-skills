import { AzureOpenAI } from "openai";

const client = new AzureOpenAI({
  endpoint: process.env.AZURE_OPENAI_ENDPOINT!,
  apiKey: process.env.AZURE_OPENAI_API_KEY!,
  apiVersion: process.env.AZURE_OPENAI_API_VERSION || "2024-10-21",
  deployment: process.env.AZURE_OPENAI_DEPLOYMENT!,
});

export async function createAzureChatCompletion(prompt: string): Promise<string> {
  const response = await client.chat.completions.create({
    model: process.env.AZURE_OPENAI_DEPLOYMENT!,
    messages: [{ role: "user", content: prompt }],
    max_tokens: 512,
  });
  return response.choices[0]?.message?.content ?? "";
}
