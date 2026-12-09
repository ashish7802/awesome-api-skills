---
name: wcag-22-accessible-authentication
title: "WCAG 2.2 Accessible Authentication (Password Managers & Passkeys)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Cognitive Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum)"]
tags: ["accessible-auth", "wcag-3-3-8", "passkeys", "paste"]
---

# WCAG 2.2 Accessible Authentication (Password Managers & Passkeys)

> **Domain**: Accessibility (a11y) / Cognitive Accessibility · **Difficulty**: Intermediate

## Summary

Allow password manager autofill, paste into credential/OTP fields, and passkey/magic-link sign-in without cognitive puzzle CAPTCHAs or character-slot memory tests.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum)
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
- **Tags**: accessible-auth, wcag-3-3-8, passkeys, paste

## Implementation Pattern

```html
<form autocomplete="on">
  <label for="login-email">Email</label>
  <input id="login-email" name="username" type="email" autocomplete="username webauthn" required />
  <label for="login-pw">Password</label>
  <input id="login-pw" name="password" type="password" autocomplete="current-password" required />
</form>
```

## Common Pitfalls to Avoid

- Adding `onPaste={(e) => e.preventDefault()}` on password or 2FA code inputs directly violates WCAG 2.2 SC 3.3.8
- Using distorted-text or math-puzzle CAPTCHAs without an accessible alternative

## Verification Checklist

- [ ] Paste and password manager autofill work across email, password, and OTP inputs
- [ ] Supports standard `autocomplete="username"` and `current-password` attributes
