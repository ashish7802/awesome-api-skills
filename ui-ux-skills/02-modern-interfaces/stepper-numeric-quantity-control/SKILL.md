---
name: stepper-numeric-quantity-control
title: "Accessible Numeric Quantity Stepper Control"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX", "WCAG 2.2"]
tags: ["quantity", "stepper", "number-input", "ecommerce"]
---

# Accessible Numeric Quantity Stepper Control

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Foundational

## Summary

Combine decrement (`-`), direct numeric input, and increment (`+`) buttons with `min`/`max` disabling for fast cart and quota adjustments.

## Authoritative Standards & Reference

- **Standards**: Form UX, WCAG 2.2
- **Reference**: https://www.nngroup.com/articles/input-steppers/
- **Tags**: quantity, stepper, number-input, ecommerce

## Implementation Pattern

```tsx
<div className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-900">
  <button type="button" disabled={qty <= min} onClick={() => setQty(qty - 1)} aria-label="Decrease quantity" className="px-3 py-1.5">−</button>
  <input type="text" inputMode="numeric" aria-label="Quantity" value={qty} onChange={handleTyped} className="w-12 text-center bg-transparent font-mono" />
  <button type="button" disabled={qty >= max} onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="px-3 py-1.5">+</button>
</div>
```

## Common Pitfalls to Avoid

- Forcing users to click `+` 45 times instead of allowing direct typing in the middle input
- Forgetting `aria-label` on `-` and `+` buttons leaves them ambiguous out of context

## Verification Checklist

- [ ] Buttons disable cleanly at `min` and `max` boundaries
- [ ] Supports both direct typed input and single-click increments
