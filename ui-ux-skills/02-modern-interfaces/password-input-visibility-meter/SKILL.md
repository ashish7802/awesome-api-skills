---
name: password-input-visibility-meter
title: "Password Input with Visibility Toggle & Live Requirements"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.3.8", "NIST SP 800-63B"]
tags: ["password", "authentication", "forms", "usability"]
---

# Password Input with Visibility Toggle & Live Requirements

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Foundational

## Summary

Let users toggle password visibility, never block pasting from password managers, and validate concrete rules live as users type.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.3.8, NIST SP 800-63B
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
- **Tags**: password, authentication, forms, usability

## Implementation Pattern

```tsx
<div className="relative">
  <input id="pw" type={show ? 'text' : 'password'} autoComplete="new-password" className="w-full pr-16" />
  <button type="button" onClick={() => setShow((v) => !v)} aria-pressed={show}
    aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs">
    {show ? 'Hide' : 'Show'}
  </button>
</div>
```

## Common Pitfalls to Avoid

- Blocking `onPaste` on password fields breaks password managers and violates WCAG 2.2 Accessible Authentication
- Hiding password requirements until after the user submits and fails

## Verification Checklist

- [ ] Paste and password manager autofill (`current-password` / `new-password`) work unobstructed
- [ ] Show/Hide toggle has explicit `aria-label` and `type="button"` so it never accidentally submits the form
