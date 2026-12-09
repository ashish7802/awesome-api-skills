---
name: ethical-ux-anti-dark-patterns
title: "Ethical Design Audit & Anti-Dark-Pattern Verification"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Ethical & Inclusive UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Deceptive Design Taxonomy (Harry Brignull)", "EU DSA / FTC Click-to-Cancel"]
tags: ["ethical-design", "anti-dark-patterns", "trust", "compliance"]
---

# Ethical Design Audit & Anti-Dark-Pattern Verification

> **Domain**: UX Research & Systems / Ethical & Inclusive UX · **Difficulty**: Foundational

## Summary

Eliminate deceptive UX patterns—confirmshaming ("No, I hate saving money"), hidden unsubscribe/cancel labyrinths (Roach Motel), pre-checked marketing opt-ins, drip pricing, and fake urgency timers—to build durable user trust and legal compliance.

## Authoritative Standards & Reference

- **Standards**: Deceptive Design Taxonomy (Harry Brignull), EU DSA / FTC Click-to-Cancel
- **Reference**: https://www.deceptive.design/
- **Tags**: ethical-design, anti-dark-patterns, trust, compliance

## Implementation Pattern

```markdown
### Anti-Dark-Pattern Pre-Release Checklist
- [ ] Unsubscribing or canceling takes the same or fewer clicks as signing up.
- [ ] All optional marketing/tracking checkboxes default to unchecked.
- [ ] Decline buttons use respectful neutral language ("Not now", "Keep free plan").
- [ ] Total price including mandatory fees is visible upfront.
```

## Common Pitfalls to Avoid

- Making the "Accept All Cookies" button bright solid primary while hiding "Reject Non-Essential" inside 3 nested toggles violates regulatory guidelines and erodes trust
- Pre-checking add-on insurance or newsletter boxes during checkout

## Verification Checklist

- [ ] Symmetrical visual weight and click depth between opt-in and opt-out choices
- [ ] Zero fake countdown timers, fabricated scarcity badges, or confirmshaming copy
