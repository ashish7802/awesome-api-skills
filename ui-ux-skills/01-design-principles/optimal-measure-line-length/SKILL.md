---
name: optimal-measure-line-length
title: "Optimal Reading Measure (45–75ch)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.8", "Typography"]
tags: ["measure", "line-length", "readability", "prose"]
---

# Optimal Reading Measure (45–75ch)

> **Domain**: Design Principles / Typography · **Difficulty**: Foundational

## Summary

Constrain long-form prose containers to 60–75 characters per line using `ch` units so eyes track effortlessly from line to line.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.8, Typography
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
- **Tags**: measure, line-length, readability, prose

## Implementation Pattern

```css
.prose-body {
  max-width: 65ch;
  font-size: 1rem;
  line-height: 1.65;
}
```

## Common Pitfalls to Avoid

- Stretching documentation paragraphs across a full 1440px monitor forces exhausting head movement and line-skipping
- Narrow columns under 35ch create ragged line breaks and awkward word wrapping

## Verification Checklist

- [ ] Body paragraphs cap width between 55ch and 75ch
- [ ] Wide tables and code blocks can break out wider than prose columns when needed
