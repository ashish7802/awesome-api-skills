---
name: virtual-keyboard-mobile-layout
title: "Mobile Virtual Keyboard & `visualViewport` Form Adaptation"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Advanced
version: "1.0.0"
standards: ["Visual Viewport API", "VirtualKeyboard API"]
tags: ["virtual-keyboard", "visual-viewport", "mobile-forms", "chat-ui"]
---

# Mobile Virtual Keyboard & `visualViewport` Form Adaptation

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Advanced

## Summary

Keep active form inputs, chat composers, and sticky bottom submit bars visible above soft mobile keyboards via `window.visualViewport` and `interactive-widget=resizes-content`.

## Authoritative Standards & Reference

- **Standards**: Visual Viewport API, VirtualKeyboard API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Visual_Viewport_API
- **Tags**: virtual-keyboard, visual-viewport, mobile-forms, chat-ui

## Implementation Pattern

```ts
export function observeKeyboardInset(onChange: (px: number) => void) {
  const vv = window.visualViewport;
  if (!vv) return () => {};
  const update = () => onChange(Math.max(0, window.innerHeight - vv.height - vv.offsetTop));
  vv.addEventListener('resize', update);
  return () => vv.removeEventListener('resize', update);
}
```

## Common Pitfalls to Avoid

- Using `position: fixed; bottom: 0;` for a mobile modal footer lets the iOS software keyboard cover the Submit button completely
- Listening only to `window.resize` misses iOS Safari keyboard open/close events that only fire on `window.visualViewport`

## Verification Checklist

- [ ] Focused form fields remain scrolled comfortably above the software keyboard
- [ ] Cleans up `visualViewport` event listeners on unmount
