---
name: web-storage-quota-safe-persistence
title: "Quota-Safe & Private-Mode-Safe `localStorage` Persistence"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard — Web Storage API"]
tags: ["localStorage", "persistence", "error-handling", "resilience"]
---

# Quota-Safe & Private-Mode-Safe `localStorage` Persistence

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Foundational

## Summary

Wrap `localStorage.getItem`/`setItem` in defensive `try/catch` helpers with schema version validation so Safari private browsing, sandboxed iframes, corrupted JSON, or quota limits never crash the app.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — Web Storage API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API
- **Tags**: localStorage, persistence, error-handling, resilience

## Implementation Pattern

```ts
export function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
```

## Common Pitfalls to Avoid

- Calling `JSON.parse(localStorage.getItem(k)!)` without error handling white-screens returning users if a previous schema version stored incompatible data
- Storing sensitive auth tokens or PII inside `localStorage` exposes them to any XSS vector

## Verification Checklist

- [ ] All `localStorage` reads/writes handle `SecurityError`, `QuotaExceededError`, and malformed JSON cleanly
- [ ] Never stores secrets or sensitive credentials in `localStorage`
