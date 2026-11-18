# OpenAI API Skill

## Overview
OpenAI provides advanced machine learning models via REST API. This skill covers Chat Completions, Embeddings, and Vision models, focusing on streaming architectures and context management.

## Installation
```bash
npm install openai
pip install openai
```

## Authentication
Authenticate using a Bearer token (`OPENAI_API_KEY`). For enterprise organizations, supply the `OPENAI_ORG_ID` to properly attribute billing.

## Core Concepts
- **Messages**: An array of `{ role, content }` objects representing conversation history.
- **Temperature**: Controls randomness (0.0 for deterministic, 1.0 for creative).
- **Tokens**: The atomic unit of billing and context limits.

## Common Workflows
1. Construct a system prompt.
2. Append user input to the messages array.
3. Call `chat.completions.create` with `stream: true` for low-latency UX.

## Error Handling
Catch `OpenAIError`. Handle `RateLimitError` (HTTP 429) via exponential backoff. Handle `LengthError` by dynamically summarizing or trimming the context window before retrying.

## Security
Never inject unsanitized user input directly into system prompts to avoid prompt injection attacks. Do not leak API keys in frontend bundles.

## Rate Limits
Limits are tiered by organization usage tier (RPM, TPM, and batch queue limits). Always read `x-ratelimit-remaining-requests`, `x-ratelimit-remaining-tokens`, and `retry-after` response headers, and back off exponentially on HTTP `429`.

## Best Practices
Use `max_completion_tokens` (or `max_output_tokens` on the newer Responses API — see [`openai-responses`](../openai-responses/SKILL.md)) defensively to bound costs. Utilize Structured Outputs (`response_format` / `text.format`) and function calling (`tools`) rather than fragile regex parsing.

## Troubleshooting
If you receive a context-length error, count tokens before sending the request or summarize earlier turns.

## References
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)

## Why use this skill
Use this when your agent works with **openai** — structured patterns beat pasted docs and prevent common hallucinations.

## AI pitfalls
- Using retired legacy Completions or deprecated pre-2024 model IDs instead of current supported model families
- Confusing Chat Completions (`/v1/chat/completions`) with the newer Responses API (`/v1/responses`) or Embeddings API (`/v1/embeddings`)
- Omitting rate-limit, timeout, and token budget handling

## Production checklist
- [ ] Secrets in environment variables (`OPENAI_API_KEY`), not source code
- [ ] Error handling and logging in place
- [ ] Rate limits, retries, and timeouts configured

## Related skills
- [`vercel-ai-sdk`](../vercel-ai-sdk/SKILL.md) — integrates with
- [`langchain`](../langchain/SKILL.md) — integrates with
- [`pinecone`](../pinecone/SKILL.md) — works well with

---
> **Last Verified:** 2026-11-18

