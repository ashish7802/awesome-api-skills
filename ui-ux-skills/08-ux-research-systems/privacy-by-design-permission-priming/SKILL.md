---
name: privacy-by-design-permission-priming
title: "Contextual Permission Priming & Privacy-Respecting Prompts"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Ethical & Inclusive UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Chrome Permissions UX Guidelines", "Apple HIG Requesting Permission"]
tags: ["permissions", "privacy-ux", "notifications", "trust"]
---

# Contextual Permission Priming & Privacy-Respecting Prompts

> **Domain**: UX Research & Systems / Ethical & Inclusive UX · **Difficulty**: Foundational

## Summary

Never fire OS browser permission prompts (Notifications, Geolocation, Clipboard, Camera) on initial page load—wait until the user initiates a relevant action, explain the clear user benefit first, and respect "Not now" gracefully.

## Authoritative Standards & Reference

- **Standards**: Chrome Permissions UX Guidelines, Apple HIG Requesting Permission
- **Reference**: https://web.dev/articles/permission-ux
- **Tags**: permissions, privacy-ux, notifications, trust

## Implementation Pattern

```markdown
### Permission Priming Flow
1. User clicks "Use my location" or "Enable alerts" (never on mount).
2. Inline microcopy states exactly why permission is needed and what stays private.
3. Only after user intent, invoke browser permission API; if denied, display a calm fallback path.
```

## Common Pitfalls to Avoid

- Triggering `Notification.requestPermission()` 2 seconds after landing leads to > 90% permanent browser blocks and triggers Chrome Quiet UI throttling
- Dead-ending the app when a user declines an optional permission instead of offering manual input

## Verification Checklist

- [ ] Zero unsolicited OS permission prompts on initial page load
- [ ] Always offers a clean manual fallback if permission is denied
