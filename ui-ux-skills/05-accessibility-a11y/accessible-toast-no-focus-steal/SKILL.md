---
name: accessible-toast-no-focus-steal
title: "Non-Intrusive Status Toasts (Never Steal Keyboard Focus)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Live Regions", "WCAG 2.2 SC 3.2.2"]
tags: ["toast-a11y", "focus-steal", "aria-live", "notifications"]
---

# Non-Intrusive Status Toasts (Never Steal Keyboard Focus)

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Foundational

## Summary

Announce transient status toasts via `aria-live="polite"` without yanking keyboard focus away from the form or table the user is actively operating.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Live Regions, WCAG 2.2 SC 3.2.2
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/alert/
- **Tags**: toast-a11y, focus-steal, aria-live, notifications

## Implementation Pattern

```tsx
// Announce copy confirmation politely without shifting focus away from the clicked button
<div aria-live="polite" className="sr-only">{copied ? 'Copied SKILL.md to clipboard' : ''}</div>
```

## Common Pitfalls to Avoid

- Calling `.focus()` on a toast popup rips keyboard focus out of the user’s active form field
- Using `role="alert"` for non-urgent success messages interrupts screen readers aggressively

## Verification Checklist

- [ ] Toasts never steal focus on appear
- [ ] Actionable toasts (Undo) provide a dedicated keyboard shortcut or generous hover/focus-paused duration
