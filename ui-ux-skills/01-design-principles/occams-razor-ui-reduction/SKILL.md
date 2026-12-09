---
name: occams-razor-ui-reduction
title: "Occam's Razor for Interface Architecture"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["occams-razor", "simplicity", "ia", "minimalism"]
---

# Occam's Razor for Interface Architecture

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Favor the simplest interaction architecture that solves the user task cleanly without unnecessary modes, controls, or abstractions.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/occams-razor/
- **Tags**: occams-razor, simplicity, ia, minimalism

## Implementation Pattern

```tsx
// Prefer a single live search input with optional filter chips over a 3-mode query builder modal
<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter records..." />
```

## Common Pitfalls to Avoid

- Introducing separate "View Mode" and "Edit Mode" toggles when inline editing is simpler and safer
- Adding settings toggles for edge cases that affect <1% of users

## Verification Checklist

- [ ] Every visible control solves a validated recurring user need
- [ ] Zero redundant chrome or duplicate actions compete in the same toolbar
