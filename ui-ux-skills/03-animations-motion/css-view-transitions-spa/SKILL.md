---
name: css-view-transitions-spa
title: "Same-Document View Transitions API (`startViewTransition`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS View Transitions Module Level 1"]
tags: ["view-transitions", "morph", "spa", "native-api"]
---

# Same-Document View Transitions API (`startViewTransition`)

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Smoothly cross-fade and morph shared elements across SPA route or tab switches using `document.startViewTransition()` with progressive fallback.

## Authoritative Standards & Reference

- **Standards**: CSS View Transitions Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- **Tags**: view-transitions, morph, spa, native-api

## Implementation Pattern

```ts
export function transitionState(updateDom: () => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    updateDom();
    return;
  }
  document.startViewTransition(updateDom);
}
```

## Common Pitfalls to Avoid

- Assigning duplicate `view-transition-name` values to two visible elements simultaneously aborts the entire view transition
- Forgetting feature detection (`if (!document.startViewTransition)`) breaks state updates in unsupported browsers

## Verification Checklist

- [ ] Every `view-transition-name` is strictly unique on screen during the snapshot phase
- [ ] Degrades immediately to synchronous state updates when unsupported or reduced-motion is enabled
