---
name: accessible-color-swatch-picker
title: "Accessible Color Swatch Picker (`radiogroup` + Color Names)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.1", "WAI-ARIA Radiogroup"]
tags: ["color-picker", "swatches", "radiogroup", "a11y"]
---

# Accessible Color Swatch Picker (`radiogroup` + Color Names)

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Intermediate

## Summary

Give every color swatch a human-readable color name ("Sky Blue", "Violet") via `aria-label`, clear selected checkmark/ring contrast, and Arrow-key `radiogroup` traversal.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.1, WAI-ARIA Radiogroup
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/radio/
- **Tags**: color-picker, swatches, radiogroup, a11y

## Implementation Pattern

```tsx
<div role="radiogroup" aria-label="Accent color" className="flex gap-2">
  {SWATCHES.map((s) => (
    <button key={s.hex} type="button" role="radio" aria-checked={value === s.hex} aria-label={s.name}
      onClick={() => onChange(s.hex)} style={{ backgroundColor: s.hex }}
      className="h-8 w-8 rounded-full flex items-center justify-center ring-offset-2 ring-offset-slate-950 focus-visible:ring-2" />
  ))}
</div>
```

## Common Pitfalls to Avoid

- Rendering unlabeled colored circles forces blind and color-blind users to guess between hex codes
- Showing selection only via a subtle color border that fails 3:1 contrast against the swatch fill

## Verification Checklist

- [ ] Every swatch has a plain-English color name (`aria-label`)
- [ ] Selected swatch displays a high-contrast inner checkmark or separated outer ring
