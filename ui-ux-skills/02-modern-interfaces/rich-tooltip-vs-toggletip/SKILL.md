---
name: rich-tooltip-vs-toggletip
title: "Tooltip vs Interactive Popover (Toggletip) Discipline"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.13", "WAI-ARIA APG Tooltip"]
tags: ["tooltip", "toggletip", "popover", "wcag-1-4-13"]
---

# Tooltip vs Interactive Popover (Toggletip) Discipline

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Intermediate

## Summary

Use hover/focus tooltips strictly for brief plain-text supplementary labels; use click-activated popovers whenever content contains links, buttons, or paragraphs.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.13, WAI-ARIA APG Tooltip
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
- **Tags**: tooltip, toggletip, popover, wcag-1-4-13

## Implementation Pattern

```html
<!-- Toggletip for rich interactive help (works on touch + keyboard) -->
<button type="button" aria-expanded="false" aria-controls="quota-tip">Rate limit details</button>
<div id="quota-tip" hidden role="region" class="p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs">
  100 requests/sec burst. <a href="/docs/quotas" class="text-sky-400 underline">Request increase</a>
</div>
```

## Common Pitfalls to Avoid

- Putting clickable links inside hover-only tooltips makes them vanish as soon as the pointer moves toward the link (fails WCAG 1.4.13)
- Hiding critical instructions inside hover tooltips locks out touch-screen mobile users

## Verification Checklist

- [ ] Hover tooltips are dismissible with Escape, hoverable without closing, and persistent until blur/mouseout
- [ ] Any tip containing interactive elements or essential info uses a click-toggled popover
