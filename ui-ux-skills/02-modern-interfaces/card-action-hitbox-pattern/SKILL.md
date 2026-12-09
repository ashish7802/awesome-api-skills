---
name: card-action-hitbox-pattern
title: "Accessible Clickable Card with Nested Secondary Actions"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Layout Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard", "WCAG 2.2"]
tags: ["cards", "nested-buttons", "semantics", "accessibility"]
---

# Accessible Clickable Card with Nested Secondary Actions

> **Domain**: Modern Interfaces / Layout Patterns · **Difficulty**: Intermediate

## Summary

Avoid invalid nested `<button>` inside `<button>` or clickable `<div>` anti-patterns by scoping primary card clicks to a dedicated heading link/button alongside sibling footer actions.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard, WCAG 2.2
- **Reference**: https://inclusive-components.design/cards/
- **Tags**: cards, nested-buttons, semantics, accessibility

## Implementation Pattern

```tsx
<article className="rounded-xl border border-slate-800 bg-slate-900 p-4 flex flex-col justify-between">
  <button type="button" onClick={() => onInspect(item)} className="text-left focus-visible:ring-2 focus-visible:ring-sky-400 rounded">
    <h3 className="font-bold text-white">{item.title}</h3>
    <p className="text-xs text-slate-400 mt-1">{item.summary}</p>
  </button>
  <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between">
    <button type="button" onClick={() => onCopy(item)}>Copy</button>
    <button type="button" onClick={() => onInspect(item)}>Inspect →</button>
  </div>
</article>
```

## Common Pitfalls to Avoid

- Nesting a `<button>` inside an outer clickable `<button>` or `<a>` is invalid HTML and breaks screen readers
- Using `<div onClick={...}>` without keyboard handlers locks out Tab/Enter users completely

## Verification Checklist

- [ ] Card uses semantic `<article>` with zero nested interactive elements
- [ ] Both primary inspection and secondary copy actions are independently keyboard focusable
