import Replicate from "replicate";

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN! });

export async function runPrediction(model: `${string}/${string}`, prompt: string) {
  const prediction = await replicate.predictions.create({
    model,
    input: { prompt },
    webhook: process.env.REPLICATE_WEBHOOK_URL,
    webhook_events_filter: ["completed"],
  });
  return prediction;
}
