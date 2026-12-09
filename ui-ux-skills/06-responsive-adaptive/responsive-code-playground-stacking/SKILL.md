---
name: responsive-code-playground-stacking
title: "Adaptive Split Studio (Side-by-Side Desktop → Tabbed/Stacked Mobile)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Developer Tool Responsive UX"]
tags: ["split-view", "playground", "responsive-ide", "stacking"]
---

# Adaptive Split Studio (Side-by-Side Desktop → Tabbed/Stacked Mobile)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Render code editors and live previews side-by-side at `>= 1024px` (`lg:grid-cols-2`) and stack vertically with explicit comfortable heights below `1024px` so mobile coding stays usable.

## Authoritative Standards & Reference

- **Standards**: Developer Tool Responsive UX
- **Reference**: https://web.dev/learn/design/macro-layouts
- **Tags**: split-view, playground, responsive-ide, stacking

## Implementation Pattern

```css
.studio-panes { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
@media (min-width: 1024px) {
  .studio-panes { grid-template-columns: repeat(2, minmax(0, 1fr)); height: 680px; }
}
```

## Common Pitfalls to Avoid

- Keeping `grid-cols-2` at 768px tablet portrait squishes JSON editors into unusable 340px columns
- Applying `height: 680px; overflow: hidden;` on stacked mobile views clips the second pane completely

## Verification Checklist

- [ ] Stacks cleanly to 1 column below 1024px with generous independent heights
- [ ] Both editor and preview panes remain smoothly scrollable on touch screens
