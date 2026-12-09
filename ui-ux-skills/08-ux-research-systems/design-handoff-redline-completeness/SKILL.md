---
name: design-handoff-redline-completeness
title: "Frictionless Design-to-Engineering Handoff Specification"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Ops"
difficulty: Foundational
version: "1.0.0"
standards: ["Design-Dev Collaboration Best Practices"]
tags: ["handoff", "design-specs", "responsive-spec", "design-ops"]
---

# Frictionless Design-to-Engineering Handoff Specification

> **Domain**: UX Research & Systems / Design Ops · **Difficulty**: Foundational

## Summary

Deliver complete handoff specs covering responsive behavior across 3 breakpoints (390px, 768px, 1440px), semantic tokens, truncation rules, motion durations, keyboard map, and real-world copy lengths so implementation matches intent on the first pass.

## Authoritative Standards & Reference

- **Standards**: Design-Dev Collaboration Best Practices
- **Reference**: https://www.nngroup.com/articles/developer-handoff/
- **Tags**: handoff, design-specs, responsive-spec, design-ops

## Implementation Pattern

```markdown
### Handoff Readiness Gate
1. Tokenized colors, spacing, and typography (zero mystery hex codes).
2. Breakpoint stacking rules (390px / 768px / 1440px) + max-width containment.
3. Text truncation/wrapping rules + empty/loading/error states.
4. Keyboard & ARIA focus contract.
```

## Common Pitfalls to Avoid

- Handing over a single static 1440px mockup populated with 3-word fake Latin names leaves engineers guessing how 80-character titles wrap on mobile
- Skipping a 10-minute synchronous walkthrough before engineering starts

## Verification Checklist

- [ ] Uses realistic domain content (short, typical, and long strings) in every spec
- [ ] Documents explicit responsive behavior and interactive state transitions
