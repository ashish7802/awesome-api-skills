---
name: information-scent-navigation
title: "Information Scent in Links & Navigation"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Information Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g", "WCAG 2.2 SC 2.4.4"]
tags: ["information-scent", "links", "navigation", "ia"]
---

# Information Scent in Links & Navigation

> **Domain**: Design Principles / Information Architecture · **Difficulty**: Foundational

## Summary

Give links, tabs, and buttons explicit, predictive labels that tell users exactly what destination or outcome awaits before clicking.

## Authoritative Standards & Reference

- **Standards**: NN/g, WCAG 2.2 SC 2.4.4
- **Reference**: https://www.nngroup.com/articles/information-scent/
- **Tags**: information-scent, links, navigation, ia

## Implementation Pattern

```html
<!-- High information scent -->
<a href="/docs/webhooks">Read webhook verification guide</a>
<!-- Avoid vague links like "Click here" or "Learn more" without context -->
```

## Common Pitfalls to Avoid

- Repeating generic "Learn more" links across 6 cards forces screen-reader and sighted users to guess destinations
- Using clever brand-invented jargon for primary navigation labels instead of familiar terms

## Verification Checklist

- [ ] Every link label makes sense even when read out of context in a screen reader link list
- [ ] Tab and navigation labels accurately preview the view they open
