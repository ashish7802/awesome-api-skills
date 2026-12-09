---
name: resizable-split-pane
title: "Keyboard-Accessible Resizable Split Panes"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Advanced
version: "1.0.0"
standards: ["WAI-ARIA Window Splitter APG"]
tags: ["split-pane", "resizable", "separator", "studio-ui"]
---

# Keyboard-Accessible Resizable Split Panes

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Advanced

## Summary

Allow users to adjust side-by-side IDE/studio panel widths via pointer drag and Left/Right arrow keys on a `role="separator"` handle.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Window Splitter APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/
- **Tags**: split-pane, resizable, separator, studio-ui

## Implementation Pattern

```tsx
<div
  role="separator"
  aria-orientation="vertical"
  aria-valuenow={splitPct}
  aria-valuemin={25}
  aria-valuemax={75}
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(25, p - 5));
    if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(75, p + 5));
  }}
  className="w-1.5 cursor-col-resize bg-slate-800 hover:bg-sky-400"
/>
```

## Common Pitfalls to Avoid

- Allowing users to drag a panel down to 0px with no `min-width` guard makes the panel disappear permanently
- Making the drag divider 1px wide without a generous 8-12px invisible hit zone frustrates pointer acquisition

## Verification Checklist

- [ ] Splitter enforces safe min/max bounds (e.g., 25%-75%) and double-click resets to 50%
- [ ] Supports keyboard resizing with Arrow keys and exposes `aria-valuenow`
