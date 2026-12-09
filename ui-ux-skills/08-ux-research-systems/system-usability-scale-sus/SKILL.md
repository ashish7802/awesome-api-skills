---
name: system-usability-scale-sus
title: "Standardized Usability Benchmarking with SUS (0–100)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Metrics"
difficulty: Intermediate
version: "1.0.0"
standards: ["System Usability Scale (John Brooke, 1986)"]
tags: ["sus", "ux-metrics", "benchmarking", "survey"]
---

# Standardized Usability Benchmarking with SUS (0–100)

> **Domain**: UX Research & Systems / UX Metrics · **Difficulty**: Intermediate

## Summary

Measure perceived usability consistently across releases using John Brooke’s validated 10-item System Usability Scale (SUS) where odd items score `(rating - 1)`, even items score `(5 - rating)`, and the sum multiplies by `2.5` (industry average = 68).

## Authoritative Standards & Reference

- **Standards**: System Usability Scale (John Brooke, 1986)
- **Reference**: https://www.usability.gov/how-to-and-tools/methods/system-usability-scale.html
- **Tags**: sus, ux-metrics, benchmarking, survey

## Implementation Pattern

```ts
export function calculateSusScore(responses: readonly number[]): number {
  if (responses.length !== 10) throw new Error('SUS requires exactly 10 ratings (1..5)');
  const total = responses.reduce((sum, val, i) => sum + (i % 2 === 0 ? val - 1 : 5 - val), 0);
  return total * 2.5; // >= 68 above average, >= 80.3 Grade A
}
```

## Common Pitfalls to Avoid

- Treating a SUS score of 68 as a "68% failure"—SUS is NOT a percentage; 68 is the 50th percentile average and 80.3+ represents top-decile Grade A usability
- Rewriting the wording of the 10 items invalidates comparison against published SUS benchmarks

## Verification Checklist

- [ ] Administers SUS immediately after users complete real tasks (never before using the app)
- [ ] Pairs SUS score with objective Task Success Rate and Error Rate
