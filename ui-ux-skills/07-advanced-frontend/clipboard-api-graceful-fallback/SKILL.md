---
name: clipboard-api-graceful-fallback
title: "Iframe-Safe Copy-to-Clipboard with Graceful Fallback & Live Confirmation"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Clipboard API and Events"]
tags: ["clipboard-api", "iframe-safe", "copy-button", "feedback"]
---

# Iframe-Safe Copy-to-Clipboard with Graceful Fallback & Live Confirmation

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Foundational

## Summary

Copy snippets and CLI commands via `navigator.clipboard.writeText()` wrapped in `try/catch` with an `execCommand("copy")` textarea fallback for sandboxed iframes, plus accessible "Copied" status feedback.

## Authoritative Standards & Reference

- **Standards**: W3C Clipboard API and Events
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
- **Tags**: clipboard-api, iframe-safe, copy-button, feedback

## Implementation Pattern

```ts
export async function copySafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback below for restricted iframes */ }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  return ok;
}
```

## Common Pitfalls to Avoid

- Calling `navigator.clipboard.writeText()` without `try/catch` throws unhandled `NotAllowedError` inside cross-origin preview iframes lacking `clipboard-write` permission
- Showing "Copied!" unconditionally even when the copy promise rejected misleads users

## Verification Checklist

- [ ] Only displays "Copied!" feedback when the copy helper resolves `true`
- [ ] Announces copy confirmation visibly and via `aria-live="polite"`
