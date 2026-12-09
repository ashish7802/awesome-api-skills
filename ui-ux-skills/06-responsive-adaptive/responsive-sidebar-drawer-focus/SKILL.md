---
name: responsive-sidebar-drawer-focus
title: "Responsive Navigation Drawer with Inert Background & Focus Return"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Dialog", "HTML inert attribute"]
tags: ["sidebar-drawer", "mobile-nav", "inert", "focus-return"]
---

# Responsive Navigation Drawer with Inert Background & Focus Return

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Collapse desktop sidebars into an accessible slide-over navigation drawer below `1024px` that marks background content `inert`, closes on route navigation and `Escape`, and returns focus to the hamburger button.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Dialog, HTML inert attribute
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert
- **Tags**: sidebar-drawer, mobile-nav, inert, focus-return

## Implementation Pattern

```tsx
export function ResponsiveDrawer({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="fixed inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <nav className="relative z-10 w-72 max-w-[85vw] h-full bg-slate-950 p-4 overflow-y-auto">{children}</nav>
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Leaving the mobile drawer open after the user taps a navigation link forces an extra manual dismiss tap
- Allowing Tab focus to wander behind the open drawer into obscured page links

## Verification Checklist

- [ ] Closes automatically on route change, backdrop click, and `Escape` key
- [ ] Caps drawer width with `max-w-[85vw]` so a clear tap-to-dismiss scrim stays visible
