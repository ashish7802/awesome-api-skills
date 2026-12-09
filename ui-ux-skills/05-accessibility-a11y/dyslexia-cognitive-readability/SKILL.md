---
name: dyslexia-cognitive-readability
title: "Cognitive & Dyslexia-Friendly Typography Hygiene"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Cognitive Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.8", "WCAG 2.2 SC 1.4.12"]
tags: ["dyslexia", "cognitive", "readability", "typography"]
---

# Cognitive & Dyslexia-Friendly Typography Hygiene

> **Domain**: Accessibility (a11y) / Cognitive Accessibility · **Difficulty**: Foundational

## Summary

Left-align multi-line body copy (never full `text-align: justify`), avoid long blocks of all-caps or italics, keep paragraphs short, and ensure generous letter/line spacing.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.8, WCAG 2.2 SC 1.4.12
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- **Tags**: dyslexia, cognitive, readability, typography

## Implementation Pattern

```css
.readable-prose {
  text-align: start; /* Never justify body prose — avoids visual "rivers of white" */
  line-height: 1.65;
  max-width: 65ch;
}
```

## Common Pitfalls to Avoid

- Using `text-align: justify` on web copy creates uneven word spacing rivers that hinder dyslexic and low-vision readers
- Setting entire warning paragraphs in ALL CAPS and italics slows reading speed dramatically

## Verification Checklist

- [ ] Multi-line prose is start-aligned with >= 1.5 line height and <= 75ch measure
- [ ] Layout survives WCAG 1.4.12 text-spacing bookmarklet overrides without clipping
