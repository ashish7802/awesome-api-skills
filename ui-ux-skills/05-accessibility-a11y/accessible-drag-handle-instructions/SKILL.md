---
name: accessible-drag-handle-instructions
title: "Accessible Sortable List Instructions & Live Reorder Feedback"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Advanced
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.7", "WAI-ARIA"]
tags: ["sortable", "drag-a11y", "aria-roledescription", "live-region"]
---

# Accessible Sortable List Instructions & Live Reorder Feedback

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Advanced

## Summary

Pair drag handles with `aria-roledescription="sortable"`, concise keyboard usage instructions via `aria-describedby`, and `aria-live="assertive"` move announcements.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.7, WAI-ARIA
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- **Tags**: sortable, drag-a11y, aria-roledescription, live-region

## Implementation Pattern

```tsx
<button type="button" aria-roledescription="sortable" aria-describedby="sort-instructions"
  onKeyDown={handleReorderKey}>
  Reorder {item.title}
</button>
<p id="sort-instructions" className="sr-only">Press Space to pick up, Arrow keys to move, Space to drop.</p>
```

## Common Pitfalls to Avoid

- Overusing `aria-roledescription` on standard buttons confuses users—reserve it strictly for genuine custom sortable handles
- Moving an item in DOM order without announcing its new 1-based index ("Moved to position 3 of 8")

## Verification Checklist

- [ ] Provides single-click Move Up/Down controls alongside Space+Arrow keyboard drag
- [ ] Announces pick-up, move position, drop, and Escape cancel cleanly
