import type { SQSEvent, SQSBatchResponse, SQSBatchItemFailure } from "aws-lambda";

export async function processSqsBatch(
  event: SQSEvent,
  processor: (body: string) => Promise<void>,
): Promise<SQSBatchResponse> {
  const batchItemFailures: SQSBatchItemFailure[] = [];

  for (const record of event.Records) {
    try {
      await processor(record.body);
    } catch {
      batchItemFailures.push({ itemIdentifier: record.messageId });
    }
  }

  return { batchItemFailures };
}

export const handler = async (event: SQSEvent): Promise<SQSBatchResponse> => {
  return processSqsBatch(event, async (body) => {
    const parsed = JSON.parse(body);
    if (!parsed.orderId) throw new Error("Missing orderId");
  });
};
