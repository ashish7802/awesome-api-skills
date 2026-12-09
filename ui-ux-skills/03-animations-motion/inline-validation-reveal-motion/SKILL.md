---
name: inline-validation-reveal-motion
title: "Calm Inline Validation Message Reveal"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX", "WAI-ARIA"]
tags: ["validation-motion", "forms", "inline-errors", "calm-ui"]
---

# Calm Inline Validation Message Reveal

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Fade and slide inline field validation messages softly into reserved or gently expanding space so error announcements feel informative rather than jarringly jumpy.

## Authoritative Standards & Reference

- **Standards**: Form UX, WAI-ARIA
- **Reference**: https://www.w3.org/WAI/tutorials/forms/notifications/
- **Tags**: validation-motion, forms, inline-errors, calm-ui

## Implementation Pattern

```css
@keyframes error-appear {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
.field-error { animation: error-appear 160ms ease-out; }
```

## Common Pitfalls to Avoid

- Causing a 40px vertical jump in a dense checkout form right as the user clicks the Submit button causes mis-clicks
- Fading out error messages automatically before the user finishes correcting the field

## Verification Checklist

- [ ] Error message stays visible until the field becomes valid
- [ ] Subtle 160ms entrance pairs with `aria-invalid="true"` and `aria-describedby`
