---
name: smart-clipboard-copy-fallback
title: "Resilient Clipboard Copy with Iframe Fallback & Feedback"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Foundational
version: "1.0.0"
standards: ["Clipboard API"]
tags: ["clipboard", "copy", "iframe", "feedback"]
---

# Resilient Clipboard Copy with Iframe Fallback & Feedback

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Foundational

## Summary

Wrap `navigator.clipboard.writeText()` in async try/catch with a fallback copy path and clear 2-second visual confirmation so copy buttons never fail silently in sandboxed iframes.

## Authoritative Standards & Reference

- **Standards**: Clipboard API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
- **Tags**: clipboard, copy, iframe, feedback

## Implementation Pattern

```ts
export async function safeCopy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}
```

## Common Pitfalls to Avoid

- Calling `navigator.clipboard.writeText()` without `.catch()` throws unhandled rejections in restricted iframe or HTTP contexts
- Failing to reset "Copied!" feedback state if the user switches tabs or inspects another item

## Verification Checklist

- [ ] Never throws unhandled promise rejections on permission denial
- [ ] Provides visible and accessible confirmation ("Copied!") for ~2 seconds
