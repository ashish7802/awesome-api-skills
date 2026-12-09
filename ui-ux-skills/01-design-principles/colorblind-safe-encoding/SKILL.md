---
name: colorblind-safe-encoding
title: "Color-Blind Safe Data & Status Encoding"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.1", "Okabe-Ito Palette"]
tags: ["colorblind", "deuteranopia", "charts", "non-color-cues"]
---

# Color-Blind Safe Data & Status Encoding

> **Domain**: Design Principles / Color Theory · **Difficulty**: Intermediate

## Summary

Never communicate status, errors, or chart series by hue alone; always pair color with icons, labels, or line/pattern styles.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.1, Okabe-Ito Palette
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Tags**: colorblind, deuteranopia, charts, non-color-cues

## Implementation Pattern

```tsx
// Okabe-Ito color-blind safe categorical series + explicit icon/shape indicator
export const OKABE_ITO = ['#0072B2', '#E69F00', '#009E73', '#CC79A7', '#56B4E9', '#D55E00'] as const;
```

## Common Pitfalls to Avoid

- Using only red vs green dots for status badges leaves ~8% of male users unable to distinguish states
- Highlighting invalid form inputs with only a red border and no error icon or text

## Verification Checklist

- [ ] Every status indicator combines distinct icon/shape + text label + color
- [ ] Charts remain readable when simulated in grayscale and deuteranopia/protanopia modes
