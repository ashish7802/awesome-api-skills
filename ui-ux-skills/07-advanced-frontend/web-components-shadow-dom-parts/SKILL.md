---
name: web-components-shadow-dom-parts
title: "Themeable Web Components with Shadow DOM `::part()` & CSS Custom Properties"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Web Components"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Shadow Parts Module Level 1", "WHATWG Custom Elements"]
tags: ["web-components", "shadow-dom", "part", "design-systems"]
---

# Themeable Web Components with Shadow DOM `::part()` & CSS Custom Properties

> **Domain**: Advanced Frontend / Web Components · **Difficulty**: Advanced

## Summary

Expose explicit, contract-safe styling hooks on Shadow DOM custom elements using `part="trigger"` and CSS custom properties while keeping internal DOM structure encapsulated and upgrade-safe.

## Authoritative Standards & Reference

- **Standards**: CSS Shadow Parts Module Level 1, WHATWG Custom Elements
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/::part
- **Tags**: web-components, shadow-dom, part, design-systems

## Implementation Pattern

```css
/* Consumer styles explicit public parts without fragile internal selectors */
skill-badge::part(surface) {
  background: var(--badge-bg, #0f172a);
  border-radius: 0.5rem;
}
skill-badge::part(surface):hover {
  border-color: #38bdf8;
}
```

## Common Pitfalls to Avoid

- Using `::part(a) .internal-child` is intentionally forbidden by the CSS spec—every styleable element must declare its own `part` attribute or `exportparts`
- Forgetting `:host { display: block; }` leaves custom elements defaulting to `display: inline`, breaking width/margin expectations

## Verification Checklist

- [ ] Declares `:host { display: ... }` explicitly inside Shadow DOM stylesheets
- [ ] Documents public `part` names and CSS custom properties as a versioned API
