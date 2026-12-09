---
name: accessible-name-computation
title: "Accessible Name Computation & Visible-Label Match"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.3 Label in Name", "AccName 1.2"]
tags: ["label-in-name", "voice-control", "aria-label", "accname"]
---

# Accessible Name Computation & Visible-Label Match

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Intermediate

## Summary

Ensure every control’s programmatic accessible name contains its visible text label (`WCAG 2.5.3 Label in Name`) so voice-control users (Dragon, Voice Control) can activate buttons by speaking what they see.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.3 Label in Name, AccName 1.2
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- **Tags**: label-in-name, voice-control, aria-label, accname

## Implementation Pattern

```html
<!-- Accessible name starts with the exact visible label -->
<button type="button" aria-label="Inspect Stripe skill">Inspect</button>
<!-- Avoid mismatched aria-label="View details" on a button displaying "Inspect" -->
```

## Common Pitfalls to Avoid

- Putting `aria-label="Open settings modal"` on a button whose visible text says `"Preferences"` breaks voice commands ("Click Preferences")
- Forgetting that `aria-label` completely overwrites visible button text in the accessibility tree

## Verification Checklist

- [ ] Whenever `aria-label` expands a short visible label, it begins with the exact visible text string
- [ ] Verified in Chrome DevTools Accessibility Inspector ("Computed Properties → Name")
