# Google Gemini API Skill

## Overview
Google Gemini offers natively multimodal capabilities (text, image, audio, video). This skill focuses on `@google/genai` and the v1beta API surface.

## Installation
```bash
npm install @google/genai
pip install google-genai
```

## Authentication
Use a Google API key passed to the client initialization. For GCP environments, Vertex AI authentication via IAM is preferred.

## Core Concepts
- **Parts**: The building blocks of a message. A part can be text, inline binary data (`inlineData`), or a Files API URI (`fileData`).
- **Long-Context Multimodal Models**: Modern Gemini models (e.g., `gemini-2.5-flash`, `gemini-2.5-pro`) support large multimodal context windows across text, images, audio, and video.
- **System Instructions**: Passed inside `config.systemInstruction` on `ai.models.generateContent`.

## Common Workflows
1. Initialize `new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })`.
2. Call `ai.models.generateContent({ model: 'gemini-2.5-flash', contents })`.
3. Read `response.text` and inspect candidate `finishReason` / `usageMetadata`.

## Error Handling
Watch for safety/recitation `finishReason` values and HTTP `429` quota errors. Implement exponential backoff with jitter and explicit request timeouts.

## Security
Keep `GEMINI_API_KEY` server-side only; never ship raw API keys in browser bundles. Tune safety settings according to your application's risk tolerance.

## Rate Limits
Rate limits (RPM, TPM, RPD) depend on the model and Gemini API / Vertex AI tier. Check the official Google AI rate limits table and handle `429 RESOURCE_EXHAUSTED` with backoff.

## Best Practices
Use structured outputs (`responseMimeType: 'application/json'` with `responseSchema`) for deterministic JSON extraction, and use Context Caching when repeatedly querying large documents or codebases.

## Troubleshooting
If multimodal requests fail, ensure inline data is base64-encoded with a valid MIME type (e.g., `image/jpeg`, `application/pdf`) or upload larger payloads via the Files API.

## References
- [Google Gemini API Reference](https://ai.google.dev/api)

## Why use this skill
Use this when your agent works with **gemini** — structured patterns beat pasted docs and prevent common hallucinations.

## AI pitfalls
- Importing the deprecated `@google/generative-ai` SDK instead of `@google/genai`
- Hardcoding retired `gemini-1.0` or `gemini-1.5` model IDs
- Omitting rate-limit (`429`) and token budget handling

## Production checklist
- [ ] Secrets in environment variables (`GEMINI_API_KEY`), not source code
- [ ] Error handling and logging in place
- [ ] Rate limits and timeouts configured

## Related skills
- [`langchain`](../langchain/SKILL.md) — integrates with
- [`llamaindex`](../llamaindex/SKILL.md) — integrates with

---
> **Last Verified:** 2026-11-18

