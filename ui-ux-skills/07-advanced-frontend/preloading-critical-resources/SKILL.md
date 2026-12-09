---
name: preloading-critical-resources
title: "Resource Hints Discipline (`preconnect`, `preload`, `modulepreload`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Core Web Vitals"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Resource Hints Specification"]
tags: ["preconnect", "preload", "resource-hints", "lcp"]
---

# Resource Hints Discipline (`preconnect`, `preload`, `modulepreload`)

> **Domain**: Advanced Frontend / Core Web Vitals · **Difficulty**: Intermediate

## Summary

Accelerate critical fonts, hero imagery, and API origins with targeted `<link rel="preconnect">` and `<link rel="preload">`, strictly capping hints to 2–4 above-the-fold essentials so they never starve main scripts.

## Authoritative Standards & Reference

- **Standards**: W3C Resource Hints Specification
- **Reference**: https://web.dev/articles/preconnect-and-dns-prefetch
- **Tags**: preconnect, preload, resource-hints, lcp

## Implementation Pattern

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high" />
```

## Common Pitfalls to Avoid

- Adding 15 `<link rel="preload">` tags for below-the-fold images and secondary tabs causes bandwidth contention and makes LCP worse
- Forgetting `crossorigin` on `fonts.gstatic.com` preconnect opens an unused non-CORS connection while fonts open a second CORS connection

## Verification Checklist

- [ ] Limits `<link rel="preconnect">` to 2–3 critical third-party origins used above the fold
- [ ] Zero Chrome DevTools warnings about unused preloaded resources
