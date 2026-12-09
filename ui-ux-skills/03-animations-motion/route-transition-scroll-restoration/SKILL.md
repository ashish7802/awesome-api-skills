---
name: route-transition-scroll-restoration
title: "Coordinated View Transition & Scroll-to-Top Restoration"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["History API", "View Transitions API"]
tags: ["route-transition", "scroll-restoration", "spa", "navigation"]
---

# Coordinated View Transition & Scroll-to-Top Restoration

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Synchronize SPA view switches with clean scroll restoration so new top-level views open at `y = 0` without mid-transition jump artifacts.

## Authoritative Standards & Reference

- **Standards**: History API, View Transitions API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration
- **Tags**: route-transition, scroll-restoration, spa, navigation

## Implementation Pattern

```ts
export function navigateToTab(nextTab: string, setTab: (t: string) => void) {
  setTab(nextTab);
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}
```

## Common Pitfalls to Avoid

- Switching from the bottom of a long catalog to Docs without resetting scroll leaves the user staring at the footer of the new view
- Using `behavior: "smooth"` on page navigation causes a dizzying high-speed vertical flyback across 4,000px

## Verification Checklist

- [ ] Top-level view switches reset scroll position immediately (`behavior: "instant"`)
- [ ] In-page anchor jumps respect `prefers-reduced-motion` before enabling smooth scroll
