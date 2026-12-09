---
name: jakobs-law-conventions
title: "Jakob's Law & Platform Conventions"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "NN/g"]
tags: ["jakobs-law", "conventions", "mental-models", "usability"]
---

# Jakob's Law & Platform Conventions

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Honor established UI mental models (top-left logo to home, Cmd+K search, Esc closes modals) so users transfer existing habits immediately.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, NN/g
- **Reference**: https://lawsofux.com/jakobs-law/
- **Tags**: jakobs-law, conventions, mental-models, usability

## Implementation Pattern

```ts
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  }
});
```

## Common Pitfalls to Avoid

- Inverting standard checkbox/toggle semantics or hiding navigation behind unlabeled abstract glyphs
- Re-inventing scroll mechanics (scroll-jacking) that conflict with native OS trackpad physics

## Verification Checklist

- [ ] Logo navigates home, Escape dismisses overlays, and search uses Cmd/Ctrl+K or prominent top input
- [ ] Standard form controls behave identically to native OS/browser expectations
