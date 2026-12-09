---
name: aria-pressed-toggle-consistency
title: "Stateful Filter & Toolbar Toggle Semantics (`aria-pressed`)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Button APG"]
tags: ["aria-pressed", "toggle-buttons", "filters", "a11y"]
---

# Stateful Filter & Toolbar Toggle Semantics (`aria-pressed`)

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Foundational

## Summary

Communicate pressed/active state on filter chips, sort buttons, bold/italic toolbar buttons, and bookmark buttons via native `aria-pressed="true|false"` alongside visual contrast.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Button APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/button/
- **Tags**: aria-pressed, toggle-buttons, filters, a11y

## Implementation Pattern

```tsx
<button type="button" aria-pressed={bookmarked} onClick={toggleBookmark}
  className={`px-3 py-1.5 rounded-lg border text-xs ${bookmarked ? 'bg-sky-500/20 border-sky-400 text-sky-300' : 'border-slate-800 text-slate-400'}`}>
  {bookmarked ? 'Saved' : 'Save'}
</button>
```

## Common Pitfalls to Avoid

- Changing BOTH the button label ("Mute" ↔ "Unmute") AND setting `aria-pressed="true"` creates confusing double negatives ("Unmute, pressed")—pick one: static label + `aria-pressed`, OR dynamic label without `aria-pressed`
- Relying only on a color fill change without `aria-pressed` hides state from assistive tech

## Verification Checklist

- [ ] Static-label toggle buttons (e.g., "Bold", "Enhanced Pitfalls") always set `aria-pressed`
- [ ] Dynamic-verb buttons (e.g., "Play" / "Pause") swap label cleanly without confusing `aria-pressed`
