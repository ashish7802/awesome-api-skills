import { ManagementClient } from "auth0";

const management = new ManagementClient({
  domain: process.env.AUTH0_DOMAIN!,
  clientId: process.env.AUTH0_CLIENT_ID!,
  clientSecret: process.env.AUTH0_CLIENT_SECRET!,
});

export async function updateUserMetadata(userId: string, role: string) {
  if (!userId) throw new Error("userId is required");
  const response = await management.users.update(
    { id: userId },
    { app_metadata: { role, updatedAt: new Date().toISOString() } }
  );
  return response.data;
}
