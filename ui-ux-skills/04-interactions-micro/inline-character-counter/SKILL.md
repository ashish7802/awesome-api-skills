---
name: inline-character-counter
title: "Polite Character Limit Counter (Soft Warning Approach)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["GOV.UK Design System Character Count", "WAI-ARIA"]
tags: ["character-count", "textarea", "forms", "microcopy"]
---

# Polite Character Limit Counter (Soft Warning Approach)

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Allow users to paste and edit text freely past soft limits (rather than silently truncating via `maxlength`) while showing remaining count and clear inline validation.

## Authoritative Standards & Reference

- **Standards**: GOV.UK Design System Character Count, WAI-ARIA
- **Reference**: https://design-system.service.gov.uk/components/character-count/
- **Tags**: character-count, textarea, forms, microcopy

## Implementation Pattern

```tsx
const remaining = maxChars - value.length;
<p aria-live="polite" className={`text-xs font-mono ${remaining < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
  {remaining >= 0 ? `${remaining} characters remaining` : `${Math.abs(remaining)} characters over limit`}
</p>
```

## Common Pitfalls to Avoid

- Hard `maxlength` silently chops off pasted paragraphs mid-sentence without notifying the user
- Putting `aria-live="assertive"` on a character counter interrupts screen readers on every single keystroke

## Verification Checklist

- [ ] Let users paste full text and trim cleanly with visible over-limit feedback
- [ ] Debounces or uses `aria-live="polite"` near threshold so screen readers stay calm
