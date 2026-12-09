---
name: whitespace-active-breathing-room
title: "Active Whitespace & Information Breathing Room"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Foundational
version: "1.0.0"
standards: ["Visual Design Principles"]
tags: ["whitespace", "negative-space", "density", "comprehension"]
---

# Active Whitespace & Information Breathing Room

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Foundational

## Summary

Use generous macro whitespace between page sections and balanced micro whitespace inside components to elevate comprehension and calm.

## Authoritative Standards & Reference

- **Standards**: Visual Design Principles
- **Reference**: https://www.nngroup.com/articles/whitespace-web-design/
- **Tags**: whitespace, negative-space, density, comprehension

## Implementation Pattern

```css
.section-flow > * + * { margin-top: clamp(3rem, 6vw, 5rem); }
.card-body { padding: 1.5rem; display: grid; gap: 0.75rem; }
```

## Common Pitfalls to Avoid

- Filling every square pixel with banners, tickers, and sidebars triggers banner blindness and cognitive fatigue
- Adding excessive empty padding inside high-frequency enterprise data tables wastes screen utility

## Verification Checklist

- [ ] Whitespace density matches the product context (airy for marketing, structured/scannable for tools)
- [ ] Major thematic sections are separated by generous vertical rhythm
