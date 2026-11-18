import { Novu } from "@novu/api";

const novu = new Novu({ secretKey: process.env.NOVU_SECRET_KEY! });

export async function triggerOrderAlert(subscriberId: string, orderId: string) {
  const result = await novu.trigger({
    workflowId: "order-confirmation",
    to: { subscriberId },
    payload: { orderId },
  });
  return result.result;
}
