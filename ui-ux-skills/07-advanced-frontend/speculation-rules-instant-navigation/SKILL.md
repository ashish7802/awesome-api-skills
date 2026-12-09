---
name: speculation-rules-instant-navigation
title: "Near-Instant Page Navigations with Speculation Rules API"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["WICG Speculation Rules API"]
tags: ["speculation-rules", "prerender", "prefetch", "navigation-perf"]
---

# Near-Instant Page Navigations with Speculation Rules API

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Advanced

## Summary

Prefetch or prerender high-probability next-page navigations conservatively on hover/pointerdown (`eagerness: "moderate"`) using `<script type="speculationrules">` while respecting Save-Data and avoiding state-mutating URLs.

## Authoritative Standards & Reference

- **Standards**: WICG Speculation Rules API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API
- **Tags**: speculation-rules, prerender, prefetch, navigation-perf

## Implementation Pattern

```html
<script type="speculationrules">
{
  "prefetch": [{
    "where": {
      "and": [
        { "href_matches": "/*" },
        { "not": { "href_matches": "/logout*" } },
        { "not": { "selector_matches": "[data-no-prefetch]" } }
      ]
    },
    "eagerness": "moderate"
  }]
}
</script>
```

## Common Pitfalls to Avoid

- Prerendering logout, checkout, or analytics-triggering URLs causes unintended side effects before the user clicks
- Using `eagerness: "immediate"` on every link in a 200-link directory wastes user bandwidth and server capacity

## Verification Checklist

- [ ] Excludes destructive/auth endpoints (`/logout`, `/delete`) via `"not"` match rules
- [ ] Uses `"moderate"` or `"conservative"` eagerness for directory links
