import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
  timeout: 30_000,
  maxRetries: 2,
});

export async function extractSupportTicket(rawEmail: string) {
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    instructions: "Extract a structured support ticket from the incoming customer message.",
    input: rawEmail,
    max_output_tokens: 400,
    store: false,
    text: {
      format: {
        type: "json_schema",
        name: "support_ticket",
        strict: true,
        schema: {
          type: "object",
          properties: {
            priority: { type: "string", enum: ["low", "medium", "high"] },
            summary: { type: "string" },
            category: { type: "string" },
          },
          required: ["priority", "summary", "category"],
          additionalProperties: false,
        },
      },
    },
  });

  return JSON.parse(response.output_text);
}
