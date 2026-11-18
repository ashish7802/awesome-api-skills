import {
  BedrockRuntimeClient,
  ConverseCommand,
  type Message,
} from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
  maxAttempts: 5,
});

export async function runConverse(prompt: string, systemPrompt?: string) {
  const modelId =
    process.env.BEDROCK_MODEL_ID || "us.anthropic.claude-sonnet-4-20250514-v1:0";
  const messages: Message[] = [{ role: "user", content: [{ text: prompt }] }];

  const response = await client.send(
    new ConverseCommand({
      modelId,
      ...(systemPrompt ? { system: [{ text: systemPrompt }] } : {}),
      messages,
      inferenceConfig: { maxTokens: 1024, temperature: 0.2 },
    }),
  );

  const text =
    response.output?.message?.content
      ?.map((block) => ("text" in block ? block.text : ""))
      .join("") ?? "";

  return {
    text,
    stopReason: response.stopReason,
    usage: response.usage,
  };
}
