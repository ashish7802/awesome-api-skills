---
name: mutation-observer-dom-sync
title: "Scoped DOM Attribute & Subtree Observation (`MutationObserver`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Browser Observer APIs"
difficulty: Advanced
version: "1.0.0"
standards: ["WHATWG DOM Standard — MutationObserver"]
tags: ["MutationObserver", "dom", "theme-sync", "observers"]
---

# Scoped DOM Attribute & Subtree Observation (`MutationObserver`)

> **Domain**: Advanced Frontend / Browser Observer APIs · **Difficulty**: Advanced

## Summary

React cleanly to third-party DOM attribute changes (e.g., `data-theme` flips on `<html>` or injected embedded nodes) using a narrowly scoped `MutationObserver` with explicit `attributeFilter`.

## Authoritative Standards & Reference

- **Standards**: WHATWG DOM Standard — MutationObserver
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver
- **Tags**: MutationObserver, dom, theme-sync, observers

## Implementation Pattern

```ts
const mo = new MutationObserver(() => syncThemeToken());
mo.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme', 'class']
});
```

## Common Pitfalls to Avoid

- Observing `document.body` with `{ subtree: true, childList: true, attributes: true }` fires thousands of microtask callbacks per second during React renders
- Mutating observed attributes inside the observer callback without a guard causes infinite feedback loops

## Verification Checklist

- [ ] Always narrows observation with `attributeFilter` and avoids full-document `subtree: true`
- [ ] Calls `mo.disconnect()` cleanly on component teardown
