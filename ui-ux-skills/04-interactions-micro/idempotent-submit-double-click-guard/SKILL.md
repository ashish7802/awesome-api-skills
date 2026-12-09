---
name: idempotent-submit-double-click-guard
title: "Double-Click Submit Protection & Button Width Lock"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX", "API Idempotency"]
tags: ["double-submit", "loading-button", "idempotency", "forms"]
---

# Double-Click Submit Protection & Button Width Lock

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Prevent duplicate API requests by locking submission state during in-flight promises while preserving exact button width so surrounding controls never shift.

## Authoritative Standards & Reference

- **Standards**: Form UX, API Idempotency
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form
- **Tags**: double-submit, loading-button, idempotency, forms

## Implementation Pattern

```tsx
<button type="submit" disabled={submitting} aria-busy={submitting}
  className="relative inline-flex items-center justify-center min-w-[140px] px-4 py-2 rounded-lg bg-sky-500 text-white">
  <span className={submitting ? 'opacity-0' : ''}>Create Key</span>
  {submitting && <span className="absolute text-xs font-mono">Creating…</span>}
</button>
```

## Common Pitfalls to Avoid

- Using `disabled` during loading without keeping the button in a readable busy state can drop focus on click—alternatively use `aria-disabled="true"` and early-return in `onSubmit`
- Swapping a wide label for a tiny 16px spinner shrinks the button and shifts the entire footer bar

## Verification Checklist

- [ ] Button width stays locked when transitioning to loading state
- [ ] Early-returns on `if (submitting) return;` inside submit handler to guarantee single flight
