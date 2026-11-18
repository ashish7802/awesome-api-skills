import { Webhook } from "svix";

export function verifySvixWebhook(rawBody: string, headers: Record<string, string>) {
  const secret = process.env.SVIX_WEBHOOK_SECRET;
  if (!secret) throw new Error("Missing SVIX_WEBHOOK_SECRET");

  const wh = new Webhook(secret);
  return wh.verify(rawBody, {
    "svix-id": headers["svix-id"],
    "svix-timestamp": headers["svix-timestamp"],
    "svix-signature": headers["svix-signature"],
  });
}
