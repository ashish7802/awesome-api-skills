---
name: surface-contrast-border-hairlines
title: "Subtle Hairline Borders & Surface Separation"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Color 5", "Visual Design Systems"]
tags: ["borders", "hairlines", "surfaces", "polish"]
---

# Subtle Hairline Borders & Surface Separation

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Foundational

## Summary

Use translucent or low-contrast 1px borders (`color-mix` / rgba) so containers adapt gracefully across light, dark, and tinted surfaces.

## Authoritative Standards & Reference

- **Standards**: CSS Color 5, Visual Design Systems
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix
- **Tags**: borders, hairlines, surfaces, polish

## Implementation Pattern

```css
.panel {
  background: var(--surface-1);
  border: 1px solid color-mix(in oklab, var(--fg-default) 11%, transparent);
}
.panel:hover {
  border-color: color-mix(in oklab, var(--accent) 45%, transparent);
}
```

## Common Pitfalls to Avoid

- Using opaque harsh gray borders (#64748b) creates a heavy wireframe look that overpowers text
- Zero border and zero lightness separation leaves cards bleeding invisibly into the page background

## Verification Checklist

- [ ] Container borders are subtle enough to frame structure without competing with typography
- [ ] Interactive cards strengthen border contrast cleanly on hover and focus-visible
