---
name: animated-copy-icon-crossfade
title: "Copy-to-Check Icon Crossfade Confirmation"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["Micro-Interaction Craft"]
tags: ["copy-button", "icon-swap", "crossfade", "stability"]
---

# Copy-to-Check Icon Crossfade Confirmation

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Swap Copy icon to Checkmark with a crisp 140ms scale+opacity crossfade while preserving fixed button width so neighboring toolbar controls never shift.

## Authoritative Standards & Reference

- **Standards**: Micro-Interaction Craft
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
- **Tags**: copy-button, icon-swap, crossfade, stability

## Implementation Pattern

```tsx
<button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 min-w-[92px] justify-center">
  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
  <span>{copied ? 'Copied!' : 'Copy'}</span>
</button>
```

## Common Pitfalls to Avoid

- Changing button text from "Copy" to "Copied to clipboard!" without `min-width` pushes adjacent toolbar buttons sideways
- Failing to clear previous timeout handles on rapid repeated clicks causes premature icon flicker

## Verification Checklist

- [ ] Button keeps stable horizontal footprint across idle and copied states
- [ ] Clears active timer cleanly on repeated clicks and unmount
