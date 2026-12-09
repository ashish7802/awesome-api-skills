---
name: funnel-dropoff-friction-audit
title: "Multi-Step Funnel & Micro-Conversion Drop-Off Analysis"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Metrics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Conversion & Funnel Analytics Best Practices"]
tags: ["funnel-analysis", "drop-off", "onboarding", "form-analytics"]
---

# Multi-Step Funnel & Micro-Conversion Drop-Off Analysis

> **Domain**: UX Research & Systems / UX Metrics · **Difficulty**: Intermediate

## Summary

Instrument every discrete step of onboarding, checkout, and setup wizards—plus field-level abandonment and validation error frequency—to pinpoint exact UI friction points instead of guessing why conversions dip.

## Authoritative Standards & Reference

- **Standards**: Conversion & Funnel Analytics Best Practices
- **Reference**: https://www.nngroup.com/articles/analytics-reports-ux-strategists/
- **Tags**: funnel-analysis, drop-off, onboarding, form-analytics

## Implementation Pattern

```ts
export function computeStepConversion(steps: { name: string; users: number }[]) {
  return steps.map((step, i) => ({
    ...step,
    stepRate: i === 0 ? 1 : step.users / Math.max(1, steps[i - 1].users),
    overallRate: step.users / Math.max(1, steps[0]?.users ?? 1)
  }));
}
```

## Common Pitfalls to Avoid

- Looking only at aggregate funnel drop-off without segmenting Mobile vs Desktop hides mobile-specific keyboard or layout blockers
- Ignoring validation-error telemetry on individual form fields

## Verification Checklist

- [ ] Segments funnel drop-off by viewport class (mobile vs desktop) and entry source
- [ ] Pairs quantitative drop-off steps with session replays or 5-user usability checks
