# Resend API Skill

## Quick Start
Resend focuses on developer experience, bypassing legacy SMTP complexity. It inherently supports React Email for component-driven templating.

```bash
npm install resend react-email
```

## Common Workflows
### Transactional Emails
Trigger confirmation emails immediately after Stripe webhooks or Clerk user creations. Combine Resend with React Email to construct type-safe, cross-client compatible email components.

## Production Patterns
### Batch Sending
When notifying many users (e.g., product updates), do not iterate `resend.emails.send()` one-by-one. Chunk recipients into batches of **up to 100 emails per request** (the official Resend Batch API hard limit) and call `resend.batch.send()`. Note that attachments and scheduled sends are not supported in `batch.send()`.

## Error Recovery
Handle `ResendError`. If sending fails due to HTTP 429 (Rate Limit), respect `Retry-After` headers and route retries through a queue or dead-letter queue (DLQ) such as SQS or Redis. Monitor bounce and complaint events via signed Resend webhooks.

## Security Notes
Enforce Domain Authentication (DKIM/SPF/DMARC) in the Resend dashboard immediately. Unverified domains will land in spam or be rejected by Gmail and Outlook. Store `RESEND_API_KEY` server-side only and verify Resend webhook signatures (`svix-id`, `svix-timestamp`, `svix-signature`).

## Performance Considerations
Keep HTML payloads lean. Do not attach large binaries directly; upload large files to object storage (e.g., S3 or R2) and link a short-lived presigned URL in the email body.

## Testing Guidance
Use Resend's official test addresses (e.g., `delivered@resend.dev`, `bounced@resend.dev`) during development and CI instead of sending emails to real customer addresses.

## Troubleshooting
If emails drop, inspect the Resend Dashboard Logs tab. Statuses such as `bounced` indicate hard rejection by the receiving server. Verify that the `from` address domain matches a verified sending domain.

## References
- [Resend API Reference](https://resend.com/docs/api-reference)
- [Resend Send Batch Emails (100 max/request)](https://resend.com/docs/api-reference/emails/send-batch-emails)

## Why use this skill
Use this when your agent works with **resend** — structured patterns beat pasted docs and prevent common hallucinations.

## AI pitfalls
- Exceeding the official 100-email limit per `resend.batch.send()` request or passing attachments in batch calls
- Inventing environment variable names instead of `RESEND_API_KEY`
- Omitting error handling, `Idempotency-Key`, and retry logic for HTTP `429`

## Production checklist
- [ ] Secrets in environment variables (`RESEND_API_KEY`), not source code
- [ ] Batch requests chunked to <= 100 emails per call
- [ ] Error handling, webhook verification, and rate-limit retries configured

## Related skills
- [`stripe`](../stripe/SKILL.md) — related to
- [`clerk`](../clerk/SKILL.md) — related to
- [`svix`](../svix/SKILL.md) — related to

---
> **Last Verified:** 2026-11-18

