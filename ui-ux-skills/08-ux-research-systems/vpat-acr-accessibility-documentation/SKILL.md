---
name: vpat-acr-accessibility-documentation
title: "Enterprise Accessibility Conformance Reporting (VPAT 2.5 / ACR)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Ethical & Inclusive UX"
difficulty: Advanced
version: "1.0.0"
standards: ["ITI VPAT 2.5 (WCAG 2.2 / Section 508 / EN 301 549)"]
tags: ["vpat", "acr", "wcag-compliance", "enterprise"]
---

# Enterprise Accessibility Conformance Reporting (VPAT 2.5 / ACR)

> **Domain**: UX Research & Systems / Ethical & Inclusive UX · **Difficulty**: Advanced

## Summary

Maintain an honest, evidence-backed Accessibility Conformance Report (ACR) using the ITI VPAT 2.5 WCAG template detailing Supports / Partially Supports / Does Not Support per WCAG 2.2 AA criterion with remediation timelines.

## Authoritative Standards & Reference

- **Standards**: ITI VPAT 2.5 (WCAG 2.2 / Section 508 / EN 301 549)
- **Reference**: https://www.itic.org/policy/accessibility/vpat
- **Tags**: vpat, acr, wcag-compliance, enterprise

## Implementation Pattern

```markdown
| Criterion | Conformance Level | Remarks & Explanations |
|---|---|---|
| 2.1.1 Keyboard (A) | Supports | All catalog filters, modals, and search shortcuts operate fully via keyboard. |
| 2.4.11 Focus Not Obscured (AA) | Supports | Sticky header uses `scroll-padding-top: 5rem` and focus rings remain unobstructed. |
```

## Common Pitfalls to Avoid

- Claiming "100% Supports" based purely on an automated Lighthouse score—automated tools only catch ~30–40% of WCAG issues; manual keyboard + screen-reader testing is mandatory
- Publishing a stale 3-year-old VPAT that no longer reflects current application views

## Verification Checklist

- [ ] Combines automated axe-core audits with manual keyboard, zoom (200%/400%), and VoiceOver/NVDA testing
- [ ] Updates the ACR whenever major UI architecture changes ship
