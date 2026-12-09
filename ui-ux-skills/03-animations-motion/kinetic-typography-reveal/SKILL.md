---
name: kinetic-typography-reveal
title: "Clipped Line-Reveal Kinetic Headline"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Overflow Clip", "WCAG Accessibility"]
tags: ["kinetic-type", "text-reveal", "hero-motion", "clip"]
---

# Clipped Line-Reveal Kinetic Headline

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Intermediate

## Summary

Reveal display headlines cleanly upward out of `overflow: clip` line masks while keeping the semantic heading intact for screen readers.

## Authoritative Standards & Reference

- **Standards**: CSS Overflow Clip, WCAG Accessibility
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overflow
- **Tags**: kinetic-type, text-reveal, hero-motion, clip

## Implementation Pattern

```css
.line-mask { display: block; overflow: clip; padding-bottom: 0.08em; }
.line-inner {
  display: block;
  animation: slide-up 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes slide-up { from { transform: translateY(105%); } to { transform: translateY(0); } }
```

## Common Pitfalls to Avoid

- Splitting a headline into 40 individual `<span>` character nodes without `aria-label` on the parent causes VoiceOver to spell words letter-by-letter
- Omitting subtle bottom padding inside `overflow: clip` chops off descenders (`g`, `p`, `y`)

## Verification Checklist

- [ ] Adds descender clearance (`padding-bottom: 0.08em`) inside masked lines
- [ ] Preserves a single clean readable text string for assistive technology
