---
name: ux-benchmark-competitive-teardown
title: "Criteria-Based Competitive UX Teardown & Gap Matrix"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Research"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Competitive Usability Evaluations"]
tags: ["competitive-analysis", "benchmarking", "ux-strategy", "teardown"]
---

# Criteria-Based Competitive UX Teardown & Gap Matrix

> **Domain**: UX Research & Systems / UX Research · **Difficulty**: Intermediate

## Summary

Benchmark 3–5 competing products across concrete, task-driven UX criteria (Onboarding TTFV, Search Speed, Keyboard Ergonomics, Mobile Accessibility, Error Clarity) with annotated screenshots to uncover genuine product differentiation rather than copying surface aesthetics.

## Authoritative Standards & Reference

- **Standards**: NN/g Competitive Usability Evaluations
- **Reference**: https://www.nngroup.com/articles/competitive-usability-evaluations/
- **Tags**: competitive-analysis, benchmarking, ux-strategy, teardown

## Implementation Pattern

```markdown
| Criterion | Our Product | Benchmark A | Benchmark B | Differentiation Gap |
|---|---|---|---|---|
| Cmd+K Unified Search | < 1ms client + keyboard nav | Mouse-only | Delayed 400ms | Keep instant keyboard-first speed |
| Skill Verification | Schema + 0-warning validator | Unverified markdown | Partial lint | Surface verified badge + pitfalls |
```

## Common Pitfalls to Avoid

- Copying a market leader’s UI pattern blindly often copies their legacy UX debt along with it
- Evaluating only marketing homepages instead of signing up and testing real end-to-end workflows

## Verification Checklist

- [ ] Evaluates hands-on end-to-end user tasks across both desktop and mobile
- [ ] Separates table-stakes expectations from genuine differentiators
