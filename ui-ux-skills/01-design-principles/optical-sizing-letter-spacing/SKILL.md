---
name: optical-sizing-letter-spacing
title: "Optical Sizing & Dynamic Tracking (`letter-spacing`)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Fonts Level 4", "Typography"]
tags: ["tracking", "letter-spacing", "optical-sizing", "uppercase"]
---

# Optical Sizing & Dynamic Tracking (`letter-spacing`)

> **Domain**: Design Principles / Typography · **Difficulty**: Intermediate

## Summary

Tighten tracking slightly on large display headlines, keep body tracking neutral, and open tracking on small uppercase micro-labels.

## Authoritative Standards & Reference

- **Standards**: CSS Fonts Level 4, Typography
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing
- **Tags**: tracking, letter-spacing, optical-sizing, uppercase

## Implementation Pattern

```css
:root { font-optical-sizing: auto; }
.display-xl { letter-spacing: -0.03em; }
.eyebrow-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; }
```

## Common Pitfalls to Avoid

- Setting uppercase labels at 11px with 0 letter-spacing makes letters visually blur together
- Applying negative letter-spacing to small body copy destroys legibility

## Verification Checklist

- [ ] Small all-caps labels include +0.06em to +0.1em letter-spacing
- [ ] Display sizes >= 32px use subtle negative tracking (-0.02em to -0.03em)
