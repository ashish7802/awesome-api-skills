import OpenAI from "openai";

const deepseek = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY!,
  timeout: 30_000,
});

export async function askDeepSeek(prompt: string) {
  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: "Return concise, accurate technical answers." },
      { role: "user", content: prompt },
    ],
    max_tokens: 1024,
  });
  return completion.choices[0]?.message?.content ?? "";
}
