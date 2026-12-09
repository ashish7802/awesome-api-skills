---
name: component-telemetry-adoption-metrics
title: "Design System Adoption & Detached-Override Tracking"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems Governance"
difficulty: Advanced
version: "1.0.0"
standards: ["Design Systems Metrics & ROI"]
tags: ["adoption-metrics", "design-systems", "roi", "governance"]
---

# Design System Adoption & Detached-Override Tracking

> **Domain**: UX Research & Systems / Design Systems Governance · **Difficulty**: Advanced

## Summary

Measure real design-system health via code component adoption percentage, custom CSS override frequency, and PR review velocity rather than counting total components shipped.

## Authoritative Standards & Reference

- **Standards**: Design Systems Metrics & ROI
- **Reference**: https://www.nngroup.com/articles/design-systems-metrics/
- **Tags**: adoption-metrics, design-systems, roi, governance

## Implementation Pattern

```ts
export interface DesignSystemHealth {
  componentAdoptionPct: number; // % of UI primitives from shared system vs bespoke clones
  tokenCoveragePct: number;     // % of color/spacing rules using semantic tokens
  a11yAutomatedPassPct: number; // % of views passing axe-core zero-critical checks
}
```

## Common Pitfalls to Avoid

- Measuring design-system success solely by "number of components built" incentivizes bloated libraries nobody uses
- Ignoring why teams detach or override a component—frequent overrides reveal missing legitimate variants or poor ergonomics

## Verification Checklist

- [ ] Tracks both component adoption and override/detachment hot spots
- [ ] Uses frequent overrides as input to improve core component APIs
