---
name: peak-end-rule
title: "Peak-End Rule in User Journeys"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX", "NN/g"]
tags: ["peak-end", "delight", "confirmation", "journey"]
---

# Peak-End Rule in User Journeys

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Design memorable high-craft confirmation moments and empathetic error recovery at the emotional peak and end of key workflows.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, NN/g
- **Reference**: https://lawsofux.com/peak-end-rule/
- **Tags**: peak-end, delight, confirmation, journey

## Implementation Pattern

```tsx
<section aria-live="polite" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
  <h2 className="text-lg font-bold text-white">Deployment Live</h2>
  <p className="text-sm text-slate-300 mt-1">Production build #418 passed all checks in 18s.</p>
  <a href={deployUrl} className="inline-flex mt-4 text-sky-400 font-medium">Open Live App →</a>
</section>
```

## Common Pitfalls to Avoid

- Ending a checkout or deployment with a bare generic "Success" toast and a dead-end screen
- Leaving unhandled raw HTTP 500 stack traces as the final impression of a failed action

## Verification Checklist

- [ ] Completion screens summarize what happened and offer the logical next action
- [ ] Error states clearly explain recovery steps without blaming the user
