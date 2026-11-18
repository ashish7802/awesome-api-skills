import { verifyKey } from "@unkey/api";

export async function authorizeApiRequest(presentedKey: string) {
  const { result, error } = await verifyKey({
    key: presentedKey,
    apiId: process.env.UNKEY_API_ID!,
  });
  if (error) {
    throw new Error(`Unkey verification failed: ${error.message}`);
  }
  if (!result.valid) {
    return { allowed: false, code: result.code };
  }
  return { allowed: true, ownerId: result.ownerId, remaining: result.remaining };
}
