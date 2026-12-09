---
name: collapsible-sidebar-rail
title: "Collapsible Navigation Sidebar & Icon Rail"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Navigation Landmark"]
tags: ["sidebar", "navigation", "rail", "drawer"]
---

# Collapsible Navigation Sidebar & Icon Rail

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Offer an expandable desktop sidebar with persisted collapsed rail preference, tooltip labels in collapsed mode, and an off-canvas drawer on mobile.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Navigation Landmark
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html
- **Tags**: sidebar, navigation, rail, drawer

## Implementation Pattern

```css
.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-w, 240px) minmax(0, 1fr);
  transition: grid-template-columns 180ms ease;
}
.app-shell[data-collapsed="true"] { --sidebar-w: 64px; }
```

## Common Pitfalls to Avoid

- Hiding sidebar text without adding tooltips and accessible names leaves collapsed icons indecipherable
- Forgetting `aria-expanded` on the collapse toggle breaks screen reader state announcements

## Verification Checklist

- [ ] Collapsed icons retain `aria-label` and visible hover/focus tooltip labels
- [ ] Sidebar state persists across page reloads via `localStorage`
