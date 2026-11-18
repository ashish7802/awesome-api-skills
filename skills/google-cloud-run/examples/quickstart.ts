import { GoogleAuth } from "google-auth-library";

export function normalizeCloudRunAudience(serviceUrl: string): string {
  const parsed = new URL(serviceUrl);
  if (parsed.protocol !== "https:") {
    throw new Error("Cloud Run OIDC audience must be an HTTPS service URL.");
  }
  return parsed.origin;
}

export async function invokePrivateCloudRun<T>(
  serviceUrl: string,
  path: string,
  payload: unknown,
): Promise<T> {
  const audience = normalizeCloudRunAudience(serviceUrl);
  const auth = new GoogleAuth();
  const client = await auth.getIdTokenClient(audience);
  const response = await client.request<T>({
    url: `${audience}${path}`,
    method: "POST",
    data: payload,
    timeout: 15_000,
  });
  return response.data;
}
