---
name: visual-weight-equilibrium
title: "Visual Weight & Asymmetric Balance"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Intermediate
version: "1.0.0"
standards: ["Visual Design Foundations"]
tags: ["visual-weight", "balance", "toolbars", "composition"]
---

# Visual Weight & Asymmetric Balance

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Intermediate

## Summary

Balance visual mass across headers, toolbars, and split views by weighing size, luminance contrast, and fill density rather than raw element count.

## Authoritative Standards & Reference

- **Standards**: Visual Design Foundations
- **Reference**: https://www.interaction-design.org/literature/topics/visual-design
- **Tags**: visual-weight, balance, toolbars, composition

## Implementation Pattern

```css
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 3.5rem;
}
```

## Common Pitfalls to Avoid

- Clustering 6 heavy solid buttons on the right of a header while leaving the left bare tilts the layout
- Giving an icon-only ghost button the same visual prominence as a wide filled primary button

## Verification Checklist

- [ ] Navigation headers distribute brand, primary links, and utility actions with balanced breathing room
- [ ] Interactive controls stay on a single line without awkward wrapping on desktop viewports
