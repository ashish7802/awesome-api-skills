---
name: segmented-control-tabs
title: "Segmented Control & Adaptive View Switcher"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["Apple HIG Segmented Controls", "WAI-ARIA Radiogroup"]
tags: ["segmented-control", "view-switcher", "toggle-group"]
---

# Segmented Control & Adaptive View Switcher

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Foundational

## Summary

Use compact segmented controls for mutually exclusive view modes (Grid/List, Day/Week/Month) keeping 2–5 short single-line labels.

## Authoritative Standards & Reference

- **Standards**: Apple HIG Segmented Controls, WAI-ARIA Radiogroup
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/segmented-controls
- **Tags**: segmented-control, view-switcher, toggle-group

## Implementation Pattern

```tsx
<div role="radiogroup" aria-label="View mode" className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
  {(['grid', 'table'] as const).map((mode) => (
    <button key={mode} type="button" role="radio" aria-checked={view === mode} onClick={() => setView(mode)}
      className={`px-3 py-1 rounded-md text-xs font-medium ${view === mode ? 'bg-slate-800 text-white' : 'text-slate-400'}`}>
      {mode}
    </button>
  ))}
</div>
```

## Common Pitfalls to Avoid

- Cramming 7 long multi-word labels into a segmented control forces ugly wrapping on mobile
- Using segmented controls for page-level route navigation instead of view-mode switching

## Verification Checklist

- [ ] All segments stay single-line (`whitespace-nowrap`) with equal or balanced padding
- [ ] Active segment exposes `aria-checked="true"` or `aria-pressed="true"`
