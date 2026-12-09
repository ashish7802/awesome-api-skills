---
name: web-share-api-progressive-sharing
title: "Native OS Share Sheet Integration (`navigator.share`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Web Share API"]
tags: ["web-share", "navigator-share", "progressive-enhancement", "mobile"]
---

# Native OS Share Sheet Integration (`navigator.share`)

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Foundational

## Summary

Invoke the operating system’s native share sheet on mobile and modern desktop browsers via `navigator.share()` inside a direct click gesture, falling back cleanly to a copy-link button when unsupported.

## Authoritative Standards & Reference

- **Standards**: W3C Web Share API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share
- **Tags**: web-share, navigator-share, progressive-enhancement, mobile

## Implementation Pattern

```ts
export async function shareItem(title: string, url: string) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, url });
      return 'shared';
    } catch (err) {
      if ((err as Error).name === 'AbortError') return 'cancelled';
    }
  }
  await copySafely(url);
  return 'copied';
}
```

## Common Pitfalls to Avoid

- Treating `AbortError` (user dismissed the OS share sheet) as an error toast annoys users
- Calling `navigator.share()` after an async fetch loses transient user activation and throws `NotAllowedError`

## Verification Checklist

- [ ] Ignores `AbortError` silently when users cancel the native share sheet
- [ ] Falls back smoothly to copy-link on desktop browsers without Web Share support
