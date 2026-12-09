---
name: css-details-content-transition
title: "Modern `::details-content` Native Disclosure Animation"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Pseudo-Elements Level 4", "CSS Values Level 5"]
tags: ["details-content", "interpolate-size", "zero-js", "disclosure"]
---

# Modern `::details-content` Native Disclosure Animation

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Advanced

## Summary

Animate native HTML `<details>` open/close height smoothly using `interpolate-size: allow-keywords` and the `::details-content` pseudo-element with zero JS.

## Authoritative Standards & Reference

- **Standards**: CSS Pseudo-Elements Level 4, CSS Values Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content
- **Tags**: details-content, interpolate-size, zero-js, disclosure

## Implementation Pattern

```css
:root { interpolate-size: allow-keywords; }
details::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 220ms ease, content-visibility 220ms allow-discrete;
}
details[open]::details-content { block-size: auto; }
```

## Common Pitfalls to Avoid

- Omitting `content-visibility 220ms allow-discrete` causes closing `<details>` panels to snap shut instantly instead of animating
- Applying styles that break `<details>` readability in browsers not yet supporting `::details-content`

## Verification Checklist

- [ ] Progressively enhances native `<details>`—older browsers still toggle open/closed cleanly
- [ ] Wrapped gracefully with reduced-motion respect
