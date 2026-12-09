---
name: compound-component-composition
title: "Composable Compound Component APIs Over Prop Explosion"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Component Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["React Composition Patterns"]
tags: ["compound-components", "component-api", "composition", "react"]
---

# Composable Compound Component APIs Over Prop Explosion

> **Domain**: UX Research & Systems / Component Architecture · **Difficulty**: Intermediate

## Summary

Replace rigid mega-components burdened with 25 boolean props (`showHeaderIcon`, `footerAlignRight`, `subtitleClassName`) with clean composable compound parts (`<Card><Card.Header>...</Card.Header><Card.Body>...</Card.Body></Card>`).

## Authoritative Standards & Reference

- **Standards**: React Composition Patterns
- **Reference**: https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children
- **Tags**: compound-components, component-api, composition, react

## Implementation Pattern

```tsx
export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return <div role="dialog" aria-modal="true" className="fixed inset-0 z-50">{children}</div>;
}
Modal.Header = ({ children }: { children: React.ReactNode }) => <header className="px-6 py-4 border-b border-slate-800">{children}</header>;
Modal.Body = ({ children }: { children: React.ReactNode }) => <div className="p-6 overflow-y-auto">{children}</div>;
```

## Common Pitfalls to Avoid

- Adding a new `leftBadgeExtraSubtext` prop for every product request turns shared components into unmaintainable monoliths
- Requiring rigid direct-child inspection via `React.Children.map` breaks whenever consumers wrap a child in a tooltip or fragment—use React Context instead

## Verification Checklist

- [ ] Shares state between compound sub-components via Context, never brittle `React.Children` cloning
- [ ] Throws a clear developer error if a sub-component is rendered outside its parent root
