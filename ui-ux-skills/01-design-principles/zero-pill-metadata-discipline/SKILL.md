---
name: zero-pill-metadata-discipline
title: "Clean Typographic Metadata (Anti-Badge Clutter)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Intermediate
version: "1.0.0"
standards: ["Editorial UI Design"]
tags: ["metadata", "cards", "clean-ui", "typography"]
---

# Clean Typographic Metadata (Anti-Badge Clutter)

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Intermediate

## Summary

Render secondary card metadata with clean inline middot separators and subtle color steps instead of wrapping every attribute in boxed pills.

## Authoritative Standards & Reference

- **Standards**: Editorial UI Design
- **Reference**: https://www.nngroup.com/articles/cards-component/
- **Tags**: metadata, cards, clean-ui, typography

## Implementation Pattern

```html
<div class="flex flex-wrap items-center gap-x-2 text-xs font-mono text-slate-400">
  <span class="text-sky-300">Accessibility</span>
  <span aria-hidden="true">·</span>
  <span>WCAG 2.2 AA</span>
  <span aria-hidden="true">·</span>
  <span>Intermediate</span>
</div>
```

## Common Pitfalls to Avoid

- Stacking 5+ colorful bordered pill chips inside every grid card creates visual static and buries the title
- Using identical pill styling for both static tags and interactive filter toggles confuses users

## Verification Checklist

- [ ] Grid cards use at most 1 status pill and render secondary attributes as clean inline metadata
- [ ] Interactive filter controls are visually differentiated from static item metadata
