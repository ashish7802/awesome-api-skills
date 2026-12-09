---
name: react-use-id-accessible-aria
title: "Collision-Free Accessible IDs with React `useId`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "React Concurrent UI"
difficulty: Foundational
version: "1.0.0"
standards: ["React 18/19 Hooks", "WAI-ARIA 1.2"]
tags: ["useId", "react", "aria", "ssr-safe"]
---

# Collision-Free Accessible IDs with React `useId`

> **Domain**: Advanced Frontend / React Concurrent UI · **Difficulty**: Foundational

## Summary

Generate SSR-safe, globally unique IDs via `useId()` to wire `<label htmlFor>`, `aria-describedby`, `aria-controls`, and SVG `<linearGradient>` IDs cleanly when components render multiple times on the same page.

## Authoritative Standards & Reference

- **Standards**: React 18/19 Hooks, WAI-ARIA 1.2
- **Reference**: https://react.dev/reference/react/useId
- **Tags**: useId, react, aria, ssr-safe

## Implementation Pattern

```tsx
export function SearchField({ label, hint }: { label: string; hint: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={`${id}-hint`} />
      <p id={`${id}-hint`}>{hint}</p>
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Using `useId()` as a React list `key` prop—keys must come from stable domain data IDs
- Hardcoding static IDs like `id="search-input"` breaks label association when two instances mount simultaneously

## Verification Checklist

- [ ] Every reusable form input, dialog title, and error hint uses `useId()` prefixes
- [ ] Zero duplicate `id` attributes in the rendered DOM
