---
name: task-completion-time-on-task
title: "Quantitative Usability KPIs (Task Success, Error Rate & Time-on-Task)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Metrics"
difficulty: Foundational
version: "1.0.0"
standards: ["ISO 9241-11 Effectiveness & Efficiency"]
tags: ["task-success", "time-on-task", "quantitative-ux", "benchmarks"]
---

# Quantitative Usability KPIs (Task Success, Error Rate & Time-on-Task)

> **Domain**: UX Research & Systems / UX Metrics · **Difficulty**: Foundational

## Summary

Quantify workflow efficiency using Binary/Partial Task Completion Rate, Critical vs Non-Critical Error Counts, and Geometric Mean Time-on-Task (which resists distortion from single outlier pauses).

## Authoritative Standards & Reference

- **Standards**: ISO 9241-11 Effectiveness & Efficiency
- **Reference**: https://www.nngroup.com/articles/usability-metrics/
- **Tags**: task-success, time-on-task, quantitative-ux, benchmarks

## Implementation Pattern

```ts
export function geometricMean(timesMs: number[]): number {
  const valid = timesMs.filter((t) => t > 0);
  if (!valid.length) return 0;
  const logAvg = valid.reduce((acc, t) => acc + Math.log(t), 0) / valid.length;
  return Math.exp(logAvg);
}
```

## Common Pitfalls to Avoid

- Averaging Time-on-Task with arithmetic mean when one participant paused for 3 minutes skews the benchmark dramatically—use Geometric Mean or Median
- Including failed task durations inside successful Time-on-Task averages distorts efficiency numbers

## Verification Checklist

- [ ] Reports Task Success Rate alongside confidence intervals or sample size `n`
- [ ] Separates time-on-task for successful attempts from failed/abandoned attempts
