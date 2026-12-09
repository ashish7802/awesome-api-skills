---
name: cmd-enter-form-submission
title: "Cmd/Ctrl+Enter Quick Submit in Multiline Editors"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Productivity UX"]
tags: ["cmd-enter", "textarea", "shortcuts", "forms"]
---

# Cmd/Ctrl+Enter Quick Submit in Multiline Editors

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Foundational

## Summary

Keep plain Enter inserting newlines inside `<textarea>` editors while enabling `Cmd+Enter` / `Ctrl+Enter` to submit immediately with a subtle hint next to the button.

## Authoritative Standards & Reference

- **Standards**: Productivity UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent
- **Tags**: cmd-enter, textarea, shortcuts, forms

## Implementation Pattern

```tsx
<textarea
  onKeyDown={(e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      submitForm();
    }
  }}
/>
```

## Common Pitfalls to Avoid

- Binding plain `Enter` to submit a multiline issue description traps users who try to start a second paragraph
- Failing to check `!e.isComposing` breaks IME input confirmation for CJK languages (Japanese, Chinese, Korean)

## Verification Checklist

- [ ] Checks `!e.nativeEvent.isComposing` before handling Enter submission
- [ ] Displays platform-aware hint (`⌘↵` on macOS, `Ctrl+↵` elsewhere)
