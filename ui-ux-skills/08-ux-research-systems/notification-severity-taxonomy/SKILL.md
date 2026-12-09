---
name: notification-severity-taxonomy
title: "Notification & Alert Tier Taxonomy (Inline, Banner, Toast, Modal)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Carbon & Material Notification Patterns"]
tags: ["notifications", "toasts", "banners", "alert-taxonomy"]
---

# Notification & Alert Tier Taxonomy (Inline, Banner, Toast, Modal)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Intermediate

## Summary

Match message urgency to the exact UI surface: field-specific issues go inline next to the input, persistent system notices go in a top banner, transient non-critical confirmations use a 4s toast, and blocking destructive choices use a modal.

## Authoritative Standards & Reference

- **Standards**: Carbon & Material Notification Patterns
- **Reference**: https://carbondesignsystem.com/patterns/notification-pattern/
- **Tags**: notifications, toasts, banners, alert-taxonomy

## Implementation Pattern

```markdown
### Notification Surface Matrix
- **Inline**: Field validation, card-level copy confirmation ("Copied!").
- **Toast (auto-dismiss 4–6s)**: Non-critical background completion ("Filter reset", "Saved"). Never put critical multi-step errors in auto-dismissing toasts.
- **Persistent Banner**: Offline mode, quota warning, deprecated version.
- **Modal Dialog**: Irreversible deletion or session expiration requiring explicit action.
```

## Common Pitfalls to Avoid

- Putting a complex 3-sentence API error inside a toast that vanishes after 3 seconds prevents users from reading or copying the error
- Interrupting routine save confirmations with a blocking modal dialog

## Verification Checklist

- [ ] Critical errors persist until fixed or explicitly dismissed by the user
- [ ] Auto-dismissing toasts pause timer on hover/focus and never hold essential actions
