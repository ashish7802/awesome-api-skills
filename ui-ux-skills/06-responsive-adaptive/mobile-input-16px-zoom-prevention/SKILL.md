---
name: mobile-input-16px-zoom-prevention
title: "16px Minimum Mobile Input Font Size (Avoiding iOS Auto-Zoom)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Touch Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["iOS Safari Mobile Web Behavior"]
tags: ["ios-zoom", "input-font-size", "mobile-forms", "16px"]
---

# 16px Minimum Mobile Input Font Size (Avoiding iOS Auto-Zoom)

> **Domain**: Responsive & Adaptive / Touch Ergonomics · **Difficulty**: Foundational

## Summary

Set form `<input>`, `<select>`, and `<textarea>` font sizes to at least `16px` (`1rem`) on mobile viewports so iOS Safari never jolts the viewport with unwanted automatic zoom on focus.

## Authoritative Standards & Reference

- **Standards**: iOS Safari Mobile Web Behavior
- **Reference**: https://web.dev/articles/mobile-forms-best-practices
- **Tags**: ios-zoom, input-font-size, mobile-forms, 16px

## Implementation Pattern

```css
@media (max-width: 767px) {
  input, select, textarea { font-size: 1rem; } /* >= 16px prevents jarring iOS focus auto-zoom */
}
```

## Common Pitfalls to Avoid

- Using `text-xs` (`12px`) or `text-sm` (`14px`) on mobile search boxes causes iOS Safari to zoom in aggressively every time the user taps search, requiring manual pinch-out afterward
- Attempting to fix iOS zoom via `user-scalable=no` violates WCAG accessibility—use `16px` font size instead!

## Verification Checklist

- [ ] All mobile form inputs render at `>= 16px` (`text-base md:text-sm`)
- [ ] Never disables user viewport scaling
