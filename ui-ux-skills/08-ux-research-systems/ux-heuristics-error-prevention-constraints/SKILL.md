---
name: ux-heuristics-error-prevention-constraints
title: "Poka-Yoke Error Prevention via Smart Constraints & Defaults"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen Heuristic #5 — Error Prevention"]
tags: ["error-prevention", "poka-yoke", "constraints", "smart-defaults"]
---

# Poka-Yoke Error Prevention via Smart Constraints & Defaults

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Foundational

## Summary

Prevent user mistakes before validation ever fires using input constraints (date pickers disallowing return-before-departure, disabling invalid transitions with clear hints, live character counters, and safe defaults).

## Authoritative Standards & Reference

- **Standards**: Nielsen Heuristic #5 — Error Prevention
- **Reference**: https://www.nngroup.com/articles/slips/
- **Tags**: error-prevention, poka-yoke, constraints, smart-defaults

## Implementation Pattern

```tsx
<input
  type="date"
  min={startDate}
  value={endDate}
  onChange={(e) => setEndDate(e.target.value)}
  aria-label="End date"
/>
```

## Common Pitfalls to Avoid

- Letting users pick an end date 3 weeks before the start date and only telling them "Invalid date range" after they click Submit
- Silently disabling a Submit button with zero explanation of which required field is still missing

## Verification Checklist

- [ ] Constrains invalid ranges proactively (`min`/`max`, contextual sub-filters)
- [ ] When a control is disabled, nearby helper text clearly states why
