---
name: css-viewport-breakpoint-consistency
title: "Single Source-of-Truth Responsive Breakpoint Tokens"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSSOM View matchMedia"]
tags: ["matchmedia", "breakpoints", "tokens", "react-hooks"]
---

# Single Source-of-Truth Responsive Breakpoint Tokens

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Foundational

## Summary

Standardize media query widths across CSS and JS (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) and use `window.matchMedia` instead of polling `window.innerWidth` on resize.

## Authoritative Standards & Reference

- **Standards**: CSSOM View matchMedia
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia
- **Tags**: matchmedia, breakpoints, tokens, react-hooks

## Implementation Pattern

```ts
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
```

## Common Pitfalls to Avoid

- Running `window.addEventListener("resize", () => setWidth(window.innerWidth))` triggers hundreds of wasted React re-renders during window drag
- Using mismatched `767px` vs `768px` boundaries causes a 1px "dead zone" where neither desktop nor mobile nav renders

## Verification Checklist

- [ ] Uses `matchMedia` listeners so React re-renders ONLY when a breakpoint actually crosses
- [ ] Prefer pure CSS responsive layout over JS conditionals whenever possible to prevent SSR hydration mismatch
