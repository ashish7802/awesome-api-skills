---
name: heart-framework-ux-metrics
title: "Product UX Telemetry with Google’s HEART Framework"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Metrics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Google HEART Framework (Rodden, Hutchinson, Fu)"]
tags: ["heart-framework", "ux-metrics", "goals-signals-metrics", "analytics"]
---

# Product UX Telemetry with Google’s HEART Framework

> **Domain**: UX Research & Systems / UX Metrics · **Difficulty**: Intermediate

## Summary

Translate abstract UX goals into measurable Goals → Signals → Metrics across Happiness, Engagement, Adoption, Retention, and Task Success so UI improvements tie directly to user outcomes rather than vanity clicks.

## Authoritative Standards & Reference

- **Standards**: Google HEART Framework (Rodden, Hutchinson, Fu)
- **Reference**: https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/
- **Tags**: heart-framework, ux-metrics, goals-signals-metrics, analytics

## Implementation Pattern

```ts
export const SEARCH_HEART_MATRIX = {
  Happiness: { goal: 'Users trust search relevance', metric: 'CSAT thumbs-up rate on top result' },
  Adoption: { goal: 'Discover Cmd+K quick search', metric: '% weekly active users invoking Cmd+K' },
  TaskSuccess: { goal: 'Locate target skill rapidly', metric: 'Median seconds from query to Inspect click & zero-result rate' }
};
```

## Common Pitfalls to Avoid

- Tracking raw pageviews or "time on page" as Engagement when longer time on a documentation or checkout page actually signals confusion
- Trying to force all 5 HEART dimensions onto a single micro-feature instead of picking the 2–3 relevant dimensions

## Verification Checklist

- [ ] Defines Goal and Signal before selecting the quantitative Metric
- [ ] Balances Engagement/Adoption with Task Success and Happiness guardrails
