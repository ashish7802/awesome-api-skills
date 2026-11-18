import crypto from "node:crypto";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function createInrOrder(amountInRupees: number, receiptId: string) {
  const amountPaise = Math.round(amountInRupees * 100);
  return razorpay.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: receiptId,
  });
}

export function verifyRazorpayWebhook(
  rawBody: string,
  signatureHeader: string,
  webhookSecret: string,
): boolean {
  if (!signatureHeader || !webhookSecret) return false;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody, "utf8")
    .digest("hex");
  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(signatureHeader.trim(), "utf8");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
