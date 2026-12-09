---
name: zeigarnik-effect-progress
title: "Zeigarnik Effect & Incomplete Task Momentum"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["zeigarnik", "onboarding", "progress", "checklists"]
---

# Zeigarnik Effect & Incomplete Task Momentum

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Display clear completion progress bars and checklists on multi-step onboarding and setup flows to motivate completion.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/zeigarnik-effect/
- **Tags**: zeigarnik, onboarding, progress, checklists

## Implementation Pattern

```tsx
export function SetupProgress({ completed, total }: { completed: number; total: number }) {
  const pct = Math.round((completed / Math.max(1, total)) * 100);
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <span>{completed} of {total} steps complete ({pct}%)</span>
      <div className="h-2 rounded-full bg-slate-800"><div className="h-full rounded-full bg-sky-400" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Using manipulative dark-pattern guilt copy or un-dismissible nagging banners
- Starting a 12-step checklist at 0% with no quick win causes abandonment

## Verification Checklist

- [ ] Multi-step checklists pre-check already completed steps (e.g. Account Created)
- [ ] Users can cleanly dismiss or defer optional onboarding checklists
