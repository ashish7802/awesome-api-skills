---
name: intrinsic-sidebar-switcher-layout
title: "Every-Layout Intrinsic Sidebar & Holy-Albatross Switcher"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Intrinsic Layouts"
difficulty: Intermediate
version: "1.0.0"
standards: ["Intrinsic Web Design", "CSS Flexbox"]
tags: ["with-sidebar", "flexbox", "intrinsic-design", "breakpoint-free"]
---

# Every-Layout Intrinsic Sidebar & Holy-Albatross Switcher

> **Domain**: Responsive & Adaptive / Intrinsic Layouts · **Difficulty**: Intermediate

## Summary

Compose self-wrapping flexbox sidebars (`flex-basis` + `min-inline-size`) that automatically switch from horizontal split to vertical stack when content drops below its readable threshold.

## Authoritative Standards & Reference

- **Standards**: Intrinsic Web Design, CSS Flexbox
- **Reference**: https://every-layout.dev/layouts/sidebar/
- **Tags**: with-sidebar, flexbox, intrinsic-design, breakpoint-free

## Implementation Pattern

```css
.with-sidebar { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.with-sidebar > .sidebar { flex-basis: 16rem; flex-grow: 1; }
.with-sidebar > .main-pane { flex-basis: 0; flex-grow: 999; min-inline-size: 62%; }
```

## Common Pitfalls to Avoid

- Setting `min-inline-size` > 50% when the sidebar is wider than 45% causes premature stacking on medium viewports
- Omitting `min-width: 0` on nested flex items prevents long `<pre>` blocks from respecting flex wrapping

## Verification Checklist

- [ ] Stacks gracefully whenever the main pane would dip below 60% width
- [ ] Adapts automatically inside resizable panels without viewport media queries
