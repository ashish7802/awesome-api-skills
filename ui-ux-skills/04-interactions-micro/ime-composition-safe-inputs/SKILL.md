---
name: ime-composition-safe-inputs
title: "IME Composition-Safe Keyboard Handling (CJK Support)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["UI Events Specification"]
tags: ["ime", "is-composing", "i18n", "keyboard"]
---

# IME Composition-Safe Keyboard Handling (CJK Support)

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

Guard Enter, Escape, and shortcut handlers with `e.isComposing` so users typing Chinese, Japanese, or Korean via Input Method Editors never trigger premature submissions.

## Authoritative Standards & Reference

- **Standards**: UI Events Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing
- **Tags**: ime, is-composing, i18n, keyboard

## Implementation Pattern

```ts
function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter') handleCommit();
}
```

## Common Pitfalls to Avoid

- Pressing Enter to confirm a Japanese kanji candidate accidentally submits the entire chat message or closes the tag input
- Running regex character stripping mid-composition destroys active phonetic buffers

## Verification Checklist

- [ ] Every `Enter`/`Escape`/`Backspace` handler checks `e.isComposing`
- [ ] Avoids mutating input value synchronously during `compositionstart`..`compositionend`
