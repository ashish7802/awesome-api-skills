---
name: rate-limited-retry-countdown
title: "Actionable Retry with Exponential Backoff / Countdown"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["Rate Limit UX", "Tabular Numerals"]
tags: ["cooldown", "countdown", "retry", "otp"]
---

# Actionable Retry with Exponential Backoff / Countdown

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

When OTP resend or rate-limited API actions require a cooldown, display a live numeric countdown ("Resend code in 24s") and re-enable cleanly at zero.

## Authoritative Standards & Reference

- **Standards**: Rate Limit UX, Tabular Numerals
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
- **Tags**: cooldown, countdown, retry, otp

## Implementation Pattern

```tsx
<button type="button" disabled={secondsLeft > 0} onClick={onResend} className="font-mono tabular-nums text-xs">
  {secondsLeft > 0 ? `Resend code in ${secondsLeft}s` : 'Resend verification code'}
</button>
```

## Common Pitfalls to Avoid

- Disabling a Resend button with no explanation makes users think the form froze
- Not honoring server `Retry-After` headers causes repeated 429 failures

## Verification Checklist

- [ ] Uses `tabular-nums` so button text doesn’t jitter every second
- [ ] Re-enables automatically and cleans up `setInterval` on unmount
