---
name: css-writing-mode-international-layouts
title: "Vertical & Multi-Script Layout Adaptation (`writing-mode`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Internationalization"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Writing Modes Level 4"]
tags: ["writing-mode", "i18n", "cjk", "logical-properties"]
---

# Vertical & Multi-Script Layout Adaptation (`writing-mode`)

> **Domain**: Responsive & Adaptive / Internationalization · **Difficulty**: Advanced

## Summary

Build layouts that respect `writing-mode` and logical flow (`inline-size`, `block-size`, `margin-block`) for CJK vertical typesetting, decorative rotated axis labels, and RTL scripts without layout breakage.

## Authoritative Standards & Reference

- **Standards**: CSS Writing Modes Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/writing-mode
- **Tags**: writing-mode, i18n, cjk, logical-properties

## Implementation Pattern

```css
.chart-y-axis-label {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  inline-size: max-content;
  margin-inline: auto;
}
```

## Common Pitfalls to Avoid

- Using CSS `transform: rotate(-90deg)` instead of `writing-mode` does not update the element’s layout box, causing text to overlap neighboring columns
- Mixing physical `width`/`height` properties with vertical writing modes breaks sizing

## Verification Checklist

- [ ] Uses `writing-mode` for vertical labels so layout flow reserves accurate space
- [ ] Pairs with logical sizing (`inline-size`, `block-size`) for script-independent alignment
