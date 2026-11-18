import crypto from "node:crypto";
import { LinearClient } from "@linear/sdk";

const linear = new LinearClient({ apiKey: process.env.LINEAR_API_KEY! });

export async function createBugIssue(teamId: string, title: string, description: string) {
  const payload = await linear.createIssue({ teamId, title, description, priority: 2 });
  return { success: payload.success, issue: await payload.issue };
}

export function verifyLinearWebhook(
  rawBody: string,
  signatureHeader: string,
  secret: string,
  webhookTimestampMs: number,
  maxSkewMs = 60_000,
): boolean {
  if (Math.abs(Date.now() - webhookTimestampMs) > maxSkewMs) return false;
  const computed = crypto.createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
  const a = Buffer.from(computed, "utf8");
  const b = Buffer.from(signatureHeader.trim(), "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
