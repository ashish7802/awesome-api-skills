import { WorkOS } from "@workos-inc/node";

const workos = new WorkOS(process.env.WORKOS_API_KEY!, {
  clientId: process.env.WORKOS_CLIENT_ID!,
});

export function buildLoginRedirect(redirectUri: string, state: string): string {
  return workos.userManagement.getAuthorizationUrl({
    provider: "authkit",
    clientId: process.env.WORKOS_CLIENT_ID!,
    redirectUri,
    state,
  });
}

export async function handleOAuthCallback(code: string) {
  const authResponse = await workos.userManagement.authenticateWithCode({
    clientId: process.env.WORKOS_CLIENT_ID!,
    code,
  });
  return {
    user: authResponse.user,
    organizationId: authResponse.organizationId,
    accessToken: authResponse.accessToken,
  };
}
