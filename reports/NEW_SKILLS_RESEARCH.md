# New Skills Research & Selection Report

**Audit Date:** 2026-11-18  
**Methodology:** Evaluated modern high-demand production APIs against the existing 125-skill catalog to eliminate duplicates, verified current official vendor documentation, SDK packages, authentication models, rate limits, webhook verification, and pitfalls before implementation.

---

## 1. Deduplication Against Existing 125-Skill Catalog

Several high-priority APIs already existed in `/skills/` and were therefore audited/repaired rather than duplicated:
- Already present: `stripe`, `openai`, `anthropic`, `gemini`, `supabase`, `firebase`, `convex`, `planetscale`, `neon`, `turso`, `pinecone`, `qdrant`, `weaviate`, `upstash-redis`, `aws-s3`, `aws-dynamodb`, `cloudflare-workers`, `cloudflare-d1`, `pulumi`, `terraform`, `mapbox`, `elevenlabs`, `discord`, `slack`, `twilio`, `resend`, `postmark`, `svix`, `inngest`, `trigger-dev`, `clerk`, `auth0`, `datadog`, `sentry`, `opentelemetry`, `posthog`, `shopify`, `paddle`, `lemonsqueezy`, `braintree`.

---

## 2. Selected 16 High-Value New Skills (Verified Against Official Vendor Docs)

| # | Skill ID | Category | Official SDK / Protocol | Key Verified Facts & Pitfalls Researched |
| ---: | --- | --- | --- | --- |
| 1 | `openai-responses` | AI | `openai` (`client.responses.create`, `/v1/responses`) | Replaces legacy Assistants/Chat-only patterns; uses `output_text`, `instructions`, `text.format` for Structured Outputs, built-in tools & remote MCP servers, and `previous_response_id` / Conversations for stateful flows. |
| 2 | `aws-bedrock` | AI, Cloud | `@aws-sdk/client-bedrock-runtime` (`BedrockRuntimeClient`) | Unified `ConverseCommand` and `ConverseStreamCommand` across foundation models (Anthropic Claude, Amazon Nova, Meta Llama); uses IAM SigV4 credentials (no static API key in prod) and inference profile IDs for cross-region routing. |
| 3 | `openrouter` | AI | `@openrouter/sdk` & OpenAI-compatible `/api/v1/chat/completions` | Bearer auth (`sk-or-v1-...`), optional attribution headers (`HTTP-Referer`, `X-OpenRouter-Title`), `/api/v1/key` credit/rate-limit inspection, explicit `402` (credits) / `429` (20 RPM free tier) / provider fallback routing (`route: "fallback"`). |
| 4 | `langfuse` | AI, Observability | `@langfuse/otel`, `langfuse` | `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_BASE_URL` (EU/US/self-hosted); critical pitfall: serverless/edge runtimes terminate before background trace export unless `flushAsync()` / `forceFlush()` is awaited. |
| 5 | `chromadb` | AI, Databases | `chromadb` (`ChromaClient`, `CloudClient`) | `getOrCreateCollection`, `collection.upsert` / `collection.query` with metadata `where` filters; requires matching embedding dimensions across ingestion and queries and explicit tenant/database scoping in production server mode. |
| 6 | `workos` | Authentication | `@workos-inc/node` (`WorkOS`) | AuthKit SSO/User Management via `userManagement.getAuthorizationUrl` / `getAuthorizationUrlWithPKCE`, `authenticateWithCode`, JWT JWKS verification (`verifyAccessToken`), and webhook HMAC verification via `workos.webhooks.constructEvent`. |
| 7 | `razorpay` | Payments | `razorpay` (`Razorpay`, `razorpay/dist/utils/razorpay-utils`) | Basic Auth (`key_id:key_secret`); integer amounts in smallest currency unit (paise for INR); webhook signature validation via `validateWebhookSignature(rawBody, signature, webhookSecret)` using raw request body (`x-razorpay-signature`). |
| 8 | `notion` | Productivity, CMS | `@notionhq/client` (`Client`) | Bearer integration token (`NOTION_API_KEY`); versioned `Notion-Version` header; strict rate limit (~3 RPS average / 180–600 RPM burst), `429` + `Retry-After` handling, cursor pagination (`has_more`, `next_cursor`), explicit page/database sharing permissions. |
| 9 | `linear` | Productivity, DevOps | `@linear/sdk` (`LinearClient`, `@linear/sdk/webhooks`) | GraphQL API (`https://api.linear.app/graphql`); API key or OAuth2; 2,500 req/hr limit tracked via `X-RateLimit-Requests-Remaining` / `X-RateLimit-Complexity-*`; webhook verification via `LinearWebhookClient` checking `Linear-Signature` HMAC-SHA256 + `webhookTimestamp` replay window. |
| 10 | `whatsapp-cloud-api` | Communications | Meta Graph API (`graph.facebook.com/v22.0/<PHONE_NUMBER_ID>/messages`) | Bearer system-user token; mandatory GET webhook verification handshake (`hub.mode === "subscribe"`, `hub.verify_token`, return raw `hub.challenge`); POST webhook verification using `X-Hub-Signature-256` HMAC-SHA256 over raw body with `crypto.timingSafeEqual`; 24-hour customer service window vs pre-approved template messages. |
| 11 | `cloudinary` | Media, Storage | `cloudinary` (`v2`) | Server-side `cloudinary.uploader.upload` with eager transformations vs on-the-fly delivery URLs (`f_auto,q_auto`); secure direct browser uploads using server-generated signatures (`cloudinary.utils.api_sign_request`) without ever exposing `CLOUDINARY_API_SECRET`. |
| 12 | `deepgram` | AI, Audio | `@deepgram/sdk` (`DeepgramClient`) | Pre-recorded transcription (`listen.v1.media.transcribeUrl` / `transcribeFile`) and live streaming WebSocket (`listen.v1.connect`) with `model: "nova-3"`, `smart_format`, `diarize`, `keyterms`, and `KeepAlive` frames during silence to prevent 10s socket timeout. |
| 13 | `cloudflare-r2` | Storage, Cloud | `@aws-sdk/client-s3` (`@aws-sdk/s3-request-presigner`) / `aws4fetch` | S3-compatible endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com` with `region: "auto"`; Workers R2 bindings cannot generate presigned URLs directly (must sign with S3 API credentials); requires explicit bucket CORS policy for browser PUT uploads. |
| 14 | `aws-lambda` | Cloud, Serverless | `@types/aws-lambda` | Handler cold-start client reuse outside handler scope; SQS partial batch failure reporting (`SQSBatchResponse` / `batchItemFailures` returning failed `record.messageId` with `ReportBatchItemFailures` enabled); bounded `context.getRemainingTimeInMillis()` timeouts. |
| 15 | `google-cloud-run` | Cloud, Serverless | GCP Metadata Server / `google-auth-library` | Private service-to-service invocation requires `roles/run.invoker` IAM permission and an OIDC Identity Token whose `audience` equals the exact target Cloud Run service URL; container must listen on `process.env.PORT || 8080` on `0.0.0.0` and handle `SIGTERM` graceful shutdown. |
| 16 | `google-maps-platform` | Maps, Geospatial | Places API (New) v1 & Routes API v1 (`places.googleapis.com`, `routes.googleapis.com`) | Mandatory `X-Goog-FieldMask` header (requests fail without it; wildcard `*` triggers highest Enterprise+Atmosphere SKU billing); `X-Goog-Api-Key` header with HTTP referrer / IP / API restrictions; avoid legacy Directions/Places v0 endpoints for new integrations. |

---

## 3. Verification Tier Policy for New Skills

Every newly authored skill will:
1. Conform strictly to `packages/shared-types/schema/skill.schema.json` (zero missing fields).
2. Include comprehensive vendor-doc-verified `SKILL.md`, realistic runnable TypeScript examples under `examples/`, and automated Vitest unit/mock tests validating pure payload builders, webhook signature verifiers, or schema contracts offline (without requiring live paid vendor keys).
3. Be labeled honestly as `verificationTier: "code_example_tested"` (when backed by automated offline/mocked tests) or `"documentation_checked"` — NEVER `"officially_maintained"` or `"sandbox_integration_tested"` without real sandbox runs.
