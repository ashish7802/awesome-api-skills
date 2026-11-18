import { Inngest } from "inngest";

export const inngest = new Inngest({ id: "billing-app" });

export const processInvoice = inngest.createFunction(
  { id: "process-invoice", retries: 3 },
  { event: "billing/invoice.created" },
  async ({ event, step }) => {
    const validated = await step.run("validate-invoice", async () => {
      if (!event.data.invoiceId) throw new Error("Missing invoiceId");
      return { invoiceId: event.data.invoiceId, verified: true };
    });

    await step.sleep("wait-before-receipt", "5m");
    await step.run("send-receipt", async () => ({
      sent: true,
      invoiceId: validated.invoiceId,
    }));
  },
);
