import { task, logger } from "@trigger.dev/sdk/v3";

export const generateReportTask = task({
  id: "generate-monthly-report",
  retry: { maxAttempts: 3, minTimeoutInMs: 1000, factor: 2 },
  run: async (payload: { tenantId: string; month: string }) => {
    logger.info("Generating monthly report", payload);
    return { status: "completed", tenantId: payload.tenantId, month: payload.month };
  },
});
