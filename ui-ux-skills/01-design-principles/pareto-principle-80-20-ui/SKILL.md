---
name: pareto-principle-80-20-ui
title: "Pareto Principle (80/20 Interface Prioritization)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["pareto", "prioritization", "toolbars", "progressive-disclosure"]
---

# Pareto Principle (80/20 Interface Prioritization)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Surface the 20% of actions used 80% of the time directly in the primary workspace while moving rare operations into secondary menus.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/pareto-principle/
- **Tags**: pareto, prioritization, toolbars, progressive-disclosure

## Implementation Pattern

```tsx
<div className="flex items-center gap-2">
  <button type="button" onClick={onSave}>Save</button>
  <button type="button" onClick={onShare}>Share</button>
  <OverflowMenu items={['Duplicate', 'Export CSV', 'Archive', 'Delete']} />
</div>
```

## Common Pitfalls to Avoid

- Treating Export, Archive, Settings, and Primary Create buttons with identical visual weight in the header
- Hiding the single most frequent user action inside a kebab menu

## Verification Checklist

- [ ] Top 2-3 daily actions are accessible in 1 click directly from the main view
- [ ] Infrequent administrative actions live in a clearly labeled secondary menu
