---
name: keyboard-shortcut-help-modal
title: "Discoverable `?` Keyboard Shortcuts Reference Sheet"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML kbd Element", "Nielsen Heuristic #7"]
tags: ["kbd", "shortcuts-modal", "discoverability", "power-users"]
---

# Discoverable `?` Keyboard Shortcuts Reference Sheet

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Foundational

## Summary

Expose a scannable keyboard shortcuts modal on `?` (Shift+/) grouped by workflow context with semantic `<kbd>` keycaps so power features stay discoverable.

## Authoritative Standards & Reference

- **Standards**: HTML kbd Element, Nielsen Heuristic #7
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/kbd
- **Tags**: kbd, shortcuts-modal, discoverability, power-users

## Implementation Pattern

```html
<dl class="divide-y divide-slate-800 text-xs">
  <div class="flex items-center justify-between py-2">
    <dt class="text-slate-300">Open Quick Search</dt>
    <dd class="flex gap-1"><kbd class="px-1.5 py-0.5 rounded bg-slate-800 font-mono">⌘</kbd><kbd class="px-1.5 py-0.5 rounded bg-slate-800 font-mono">K</kbd></dd>
  </div>
</dl>
```

## Common Pitfalls to Avoid

- Hardcoding macOS `⌘` glyph on Windows/Linux without detecting platform (`Ctrl`)
- Documenting outdated shortcuts that no longer match active listeners

## Verification Checklist

- [ ] Generates shortcut cheat sheet from the same single source-of-truth registry as the event handlers
- [ ] Formats modifier labels accurately for macOS vs Windows/Linux
