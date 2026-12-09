---
name: aria-apg-slider-spinbutton
title: "WAI-ARIA Slider & Spinbutton Keyboard Precision"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Slider"]
tags: ["aria-slider", "aria-valuetext", "range", "apg"]
---

# WAI-ARIA Slider & Spinbutton Keyboard Precision

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Intermediate

## Summary

Implement range sliders with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, human-readable `aria-valuetext` (e.g., "120 milliseconds"), plus Arrow/PageUp/Home/End keys.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Slider
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
- **Tags**: aria-slider, aria-valuetext, range, apg

## Implementation Pattern

```html
<input type="range" id="timeout" min="1" max="30" value="5"
  aria-valuetext="5 seconds" aria-label="Request timeout" />
```

## Common Pitfalls to Avoid

- Omitting `aria-valuetext` on unit-based sliders (e.g., "$500", "5 seconds", "High") forces screen readers to announce bare meaningless numbers
- Building a custom `<div>` slider without PageUp/PageDown/Home/End support when native `<input type="range">` gives it free

## Verification Checklist

- [ ] Uses native `<input type="range">` styled via CSS whenever single-thumb is sufficient
- [ ] Provides meaningful `aria-valuetext` including units
