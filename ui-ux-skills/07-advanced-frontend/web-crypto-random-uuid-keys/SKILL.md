---
name: web-crypto-random-uuid-keys
title: "Collision-Free Client IDs with `crypto.randomUUID()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Web Cryptography API"]
tags: ["crypto-randomUUID", "react-keys", "zero-dependency", "web-api"]
---

# Collision-Free Client IDs with `crypto.randomUUID()`

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Foundational

## Summary

Generate cryptographically unique client IDs for toast notifications, unsaved draft rows, and optimistic mutations using built-in `crypto.randomUUID()` instead of `Math.random().toString(36)` or installing `uuid`.

## Authoritative Standards & Reference

- **Standards**: W3C Web Cryptography API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID
- **Tags**: crypto-randomUUID, react-keys, zero-dependency, web-api

## Implementation Pattern

```ts
export function createToastId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
```

## Common Pitfalls to Avoid

- Calling `crypto.randomUUID()` inside JSX `key={crypto.randomUUID()}` during render forces React to unmount and remount the entire subtree on every keystroke—always generate IDs once when the item is created
- Assuming `crypto.randomUUID` exists on plain `http://` non-localhost LAN origins (it requires a Secure Context)—keep a safe fallback

## Verification Checklist

- [ ] Generates IDs once at item creation time, never inside the React render body
- [ ] Includes a clean fallback for non-secure local network test contexts
