---
name: ux-debt-tracking-prioritization
title: "Systematic UX Debt Register & Impact-vs-Effort Triage"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Ops"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g UX Debt Management"]
tags: ["ux-debt", "quality", "triage", "design-ops"]
---

# Systematic UX Debt Register & Impact-vs-Effort Triage

> **Domain**: UX Research & Systems / Design Ops · **Difficulty**: Intermediate

## Summary

Log visual inconsistencies, broken responsive breakpoints, missing focus states, and copy papercuts in a dedicated UX Debt backlog scored by User Severity × Traffic Frequency vs Fix Effort—allocating 15–20% of sprint capacity to polish.

## Authoritative Standards & Reference

- **Standards**: NN/g UX Debt Management
- **Reference**: https://www.nngroup.com/articles/ux-debt/
- **Tags**: ux-debt, quality, triage, design-ops

## Implementation Pattern

```ts
export function uxDebtPriorityScore(severity1to4: number, traffic1to5: number, effortDays: number): number {
  return Number(((severity1to4 * traffic1to5) / Math.max(0.25, effortDays)).toFixed(2));
}
```

## Common Pitfalls to Avoid

- Letting dozens of "minor" polish bugs accumulate silently until the product feels untrustworthy and fragile
- Bundling UX fixes exclusively into giant annual "redesigns" instead of continuous weekly remediation

## Verification Checklist

- [ ] Accessibility and functional blockers (Severity 3–4) are prioritized alongside P1 engineering bugs
- [ ] Tracks verified resolution via automated tests so fixed UX debt never regresses
