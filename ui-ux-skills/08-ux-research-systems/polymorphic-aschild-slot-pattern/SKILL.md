---
name: polymorphic-aschild-slot-pattern
title: "Clean Semantic Delegation with the `Slot` / `asChild` Pattern"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Component Architecture"
difficulty: Advanced
version: "1.0.0"
standards: ["HTML Content Model", "Radix Slot Composition Pattern"]
tags: ["asChild", "slot", "polymorphic", "semantic-html"]
---

# Clean Semantic Delegation with the `Slot` / `asChild` Pattern

> **Domain**: UX Research & Systems / Component Architecture · **Difficulty**: Advanced

## Summary

Allow design-system buttons, triggers, and links to merge their styles, refs, and ARIA handlers directly onto a child `<a>` or router `<Link>` without rendering invalid nested `<button><a>` DOM elements.

## Authoritative Standards & Reference

- **Standards**: HTML Content Model, Radix Slot Composition Pattern
- **Reference**: https://www.radix-ui.com/primitives/docs/utilities/slot
- **Tags**: asChild, slot, polymorphic, semantic-html

## Implementation Pattern

```tsx
export function ButtonLink({ href, children, className = '' }: { href?: string; children: React.ReactNode; className?: string }) {
  const base = `inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${className}`;
  return href ? <a href={href} className={base}>{children}</a> : <button type="button" className={base}>{children}</button>;
}
```

## Common Pitfalls to Avoid

- Nesting an `<a>` inside a `<button>` (or vice versa) violates the HTML specification and breaks screen readers and keyboard focus
- Using overly complex TypeScript generic `as` polymorphic props often slows IDE typechecking across large apps

## Verification Checklist

- [ ] Zero nested interactive elements (`<button><a>`, `<a><button>`) in rendered DOM
- [ ] Merges `className`, `ref`, and event handlers safely when delegating to child elements
