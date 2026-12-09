---
name: html-inert-attribute-isolation
title: "Background Isolation with Native `inert` Attribute"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Keyboard & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard inert"]
tags: ["inert", "modals", "drawers", "focus-isolation"]
---

# Background Isolation with Native `inert` Attribute

> **Domain**: Accessibility (a11y) / Keyboard & Focus · **Difficulty**: Foundational

## Summary

Apply the native HTML `inert` attribute to background app roots or closed off-canvas drawers to simultaneously block pointer events, keyboard Tab focus, and screen reader browsing.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard inert
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert
- **Tags**: inert, modals, drawers, focus-isolation

## Implementation Pattern

```tsx
<div inert={isModalOpen || undefined}>
  <Navbar />
  <main>...</main>
</div>
{isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}
```

## Common Pitfalls to Avoid

- Setting `inert={false}` in older React versions could serialize `"false"` string unless using `inert={isOpen || undefined}` or React 19 boolean support
- Applying `inert` to an ancestor that ALSO contains the open modal locks out the modal itself!

## Verification Checklist

- [ ] Modal/drawer renders as a sibling outside the `inert` app container
- [ ] Off-screen closed mobile drawers receive `inert` so hidden links cannot be Tabbed
