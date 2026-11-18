import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export function buildR2Endpoint(accountId: string): string {
  if (!/^[a-f0-9]{32}$/i.test(accountId)) {
    throw new Error("Invalid Cloudflare account ID format");
  }
  return `https://${accountId}.r2.cloudflarestorage.com`;
}

export async function createPresignedUploadUrl(
  bucket: string,
  objectKey: string,
  contentType: string,
) {
  const client = new S3Client({
    region: "auto",
    endpoint: buildR2Endpoint(process.env.R2_ACCOUNT_ID!),
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID!,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    },
  });

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: objectKey,
    ContentType: contentType,
  });

  return getSignedUrl(client, command, { expiresIn: 300 });
}
