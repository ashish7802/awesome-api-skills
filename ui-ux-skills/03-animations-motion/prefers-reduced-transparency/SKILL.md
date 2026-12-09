---
name: prefers-reduced-transparency
title: "Honoring `prefers-reduced-transparency` in Layered Overlays"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Media Queries Level 5", "Apple HIG Accessibility"]
tags: ["reduced-transparency", "backdrop-filter", "a11y", "contrast"]
---

# Honoring `prefers-reduced-transparency` in Layered Overlays

> **Domain**: Animations & Motion / Motion Accessibility · **Difficulty**: Intermediate

## Summary

Switch frosted glass overlays (`backdrop-filter`) to solid high-contrast surfaces when users enable OS Reduce Transparency for visual clarity.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 5, Apple HIG Accessibility
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency
- **Tags**: reduced-transparency, backdrop-filter, a11y, contrast

## Implementation Pattern

```css
.frosted-surface { background: rgb(15 23 42 / 84%); backdrop-filter: blur(12px); }
@media (prefers-reduced-transparency: reduce) {
  .frosted-surface { background: #0f172a; backdrop-filter: none; }
}
```

## Common Pitfalls to Avoid

- Ignoring OS transparency preferences leaves visually sensitive users struggling with blurred patterns behind text
- Using translucent borders that disappear when solid surface overrides kick in

## Verification Checklist

- [ ] All `backdrop-filter` surfaces provide crisp opaque overrides under `prefers-reduced-transparency: reduce`
- [ ] Text and border contrast remain strong in both translucent and opaque modes
