---
name: otp-segmented-input
title: "One-Time Passcode (OTP) Segmented Input"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Autofill Spec", "WebOTP API"]
tags: ["otp", "2fa", "verification", "paste-handling"]
---

# One-Time Passcode (OTP) Segmented Input

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Support 6-digit verification codes with `autocomplete="one-time-code"`, `inputmode="numeric"`, auto-advance, Backspace retreat, and full-code paste handling.

## Authoritative Standards & Reference

- **Standards**: HTML Autofill Spec, WebOTP API
- **Reference**: https://web.dev/articles/sms-otp-form
- **Tags**: otp, 2fa, verification, paste-handling

## Implementation Pattern

```tsx
function handlePaste(e: React.ClipboardEvent) {
  e.preventDefault();
  const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
  onChange(digits);
}
// Use inputMode="numeric" and autoComplete="one-time-code" on the input
```

## Common Pitfalls to Avoid

- Splitting OTP into 6 separate inputs without handling paste forces users to type digits manually one by one
- Using `type="number"` renders spinner arrows and breaks leading zeroes in some browsers

## Verification Checklist

- [ ] Pasting a full 6-digit code populates all slots immediately
- [ ] Uses `inputMode="numeric"`, `pattern="[0-9]*"`, and `autoComplete="one-time-code"`
