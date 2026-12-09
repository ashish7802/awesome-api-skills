---
name: editorial-contrast-pairing
title: "Editorial Accent Restraint & Focal Framing"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Intermediate
version: "1.0.0"
standards: ["Visual Composition"]
tags: ["editorial", "hero", "restraint", "composition"]
---

# Editorial Accent Restraint & Focal Framing

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Intermediate

## Summary

Anchor high-impact hero and section compositions with generous negative space, crisp typographic contrast, and one purposeful accent voice.

## Authoritative Standards & Reference

- **Standards**: Visual Composition
- **Reference**: https://web.dev/learn/design/typography
- **Tags**: editorial, hero, restraint, composition

## Implementation Pattern

```css
.hero-lead {
  max-width: 58ch;
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem);
  color: var(--fg-secondary);
  text-wrap: pretty;
}
```

## Common Pitfalls to Avoid

- Applying rainbow multi-stop gradients to every heading and card border cheapens visual authority
- Centering long 4-sentence hero descriptions reduces reading speed compared to tight 2-line leads

## Verification Checklist

- [ ] Hero headings use `text-wrap: balance` and crisp line-height (1.05-1.15)
- [ ] Above-the-fold composition communicates core value and primary CTA immediately without scrolling
