---
name: ab-testing-ux-guardrail-metrics
title: "Rigorous UX A/B Experimentation & Guardrail Metrics"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Metrics"
difficulty: Advanced
version: "1.0.0"
standards: ["Controlled Online Experiments (Kohavi, Tang, Xu)"]
tags: ["ab-testing", "experimentation", "guardrails", "statistics"]
---

# Rigorous UX A/B Experimentation & Guardrail Metrics

> **Domain**: UX Research & Systems / UX Metrics · **Difficulty**: Advanced

## Summary

Pair every primary conversion metric in an A/B UI experiment with statistical power pre-registration and explicit UX Guardrail Metrics (error rate, undo rate, page latency, support tickets, 30-day churn) so short-term click tricks never degrade trust.

## Authoritative Standards & Reference

- **Standards**: Controlled Online Experiments (Kohavi, Tang, Xu)
- **Reference**: https://www.nngroup.com/articles/ab-testing-usability-engineering/
- **Tags**: ab-testing, experimentation, guardrails, statistics

## Implementation Pattern

```ts
export interface ExperimentSpec {
  hypothesis: string;
  primaryMetric: string;
  guardrails: string[]; // e.g., ['INP p75 <= 200ms', 'Cancel/Undo rate <= baseline', 'Zero a11y regressions']
  minSamplePerVariant: number;
  minDurationDays: number; // >= 7-14 days to cover weekday/weekend cycles
}
```

## Common Pitfalls to Avoid

- Peeking at p-values daily and stopping the test the first morning `p < 0.05` inflates false-positive rates above 25%
- Celebrating a +8% click increase caused by a confusing button label that immediately spikes Back-button bounces

## Verification Checklist

- [ ] Pre-commits sample size, minimum 1–2 full weekly cycles, and guardrail metrics before launch
- [ ] Never ships a variant that regresses Core Web Vitals, accessibility, or user retention
