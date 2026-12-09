---
name: react-portals-accessible-overlays
title: "Z-Index-Free Overlays with React `createPortal`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "React Concurrent UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["React DOM APIs"]
tags: ["createPortal", "react", "overlays", "stacking-context"]
---

# Z-Index-Free Overlays with React `createPortal`

> **Domain**: Advanced Frontend / React Concurrent UI · **Difficulty**: Intermediate

## Summary

Mount modals, dropdown menus, and toast regions cleanly into `document.body` (or a dedicated `#overlay-root`) via `createPortal` so parent `overflow: hidden` or `transform` ancestors never clip overlays.

## Authoritative Standards & Reference

- **Standards**: React DOM APIs
- **Reference**: https://react.dev/reference/react-dom/createPortal
- **Tags**: createPortal, react, overlays, stacking-context

## Implementation Pattern

```tsx
export function OverlayPortal({ children }: { children: React.ReactNode }) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}
```

## Common Pitfalls to Avoid

- Forgetting that React synthetic events still bubble up the React component tree (not just the DOM tree) through a portal, which can unexpectedly trigger parent card `onClick` handlers
- Rendering a portal without guarding `typeof document !== "undefined"` crashes SSR builds

## Verification Checklist

- [ ] Calls `e.stopPropagation()` where portal clicks should not trigger ancestor React card handlers
- [ ] Restores keyboard focus cleanly to the trigger element when the portal unmounts
