---
name: goal-gradient-effect
title: "Goal-Gradient Effect in Multi-Step Flows"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["goal-gradient", "steppers", "checkout", "progress"]
---

# Goal-Gradient Effect in Multi-Step Flows

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Communicate proximity to completion in wizards, uploads, and checkouts because user motivation accelerates as the goal nears.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/goal-gradient-effect/
- **Tags**: goal-gradient, steppers, checkout, progress

## Implementation Pattern

```tsx
<ol aria-label="Checkout progress" className="flex items-center gap-3 text-xs">
  <li className="text-emerald-400">1. Cart ✓</li>
  <li aria-current="step" className="font-semibold text-white">2. Shipping</li>
  <li className="text-slate-500">3. Review &amp; Pay</li>
</ol>
```

## Common Pitfalls to Avoid

- Hiding the total step count ("Step 2 of ?") creates anxiety and abandonment
- Adding surprise extra steps after a button labeled "Finish" breaks user trust

## Verification Checklist

- [ ] Multi-step flows show exact current step and total steps up front
- [ ] Final CTA clearly names the irreversible outcome (e.g., "Pay $29" instead of "Next")
