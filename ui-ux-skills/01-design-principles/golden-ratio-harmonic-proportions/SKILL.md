---
name: golden-ratio-harmonic-proportions
title: "Harmonic Layout Proportions (2:1, 3:2, Golden Split)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Layout & Grids"
difficulty: Intermediate
version: "1.0.0"
standards: ["Layout Composition"]
tags: ["proportions", "split-layout", "sidebar", "composition"]
---

# Harmonic Layout Proportions (2:1, 3:2, Golden Split)

> **Domain**: Design Principles / Layout & Grids · **Difficulty**: Intermediate

## Summary

Balance primary workspaces and supporting sidebars using stable proportions (e.g., 8:4, 7:5, or ~62:38) rather than awkward 50:50 splits when roles differ.

## Authoritative Standards & Reference

- **Standards**: Layout Composition
- **Reference**: https://web.dev/learn/design/macro-layouts
- **Tags**: proportions, split-layout, sidebar, composition

## Implementation Pattern

```css
.editorial-split {
  display: grid;
  grid-template-columns: minmax(0, 1.618fr) minmax(260px, 1fr);
  gap: 2rem;
}
@media (max-width: 900px) { .editorial-split { grid-template-columns: 1fr; } }
```

## Common Pitfalls to Avoid

- Giving a secondary metadata sidebar 50% width starves the main content canvas
- Forgetting a minimum width on sidebars crushes controls on mid-size laptop screens

## Verification Checklist

- [ ] Primary content receives dominant visual proportion over inspector or metadata rails
- [ ] Multi-column proportions collapse cleanly into a single stack below tablet width
