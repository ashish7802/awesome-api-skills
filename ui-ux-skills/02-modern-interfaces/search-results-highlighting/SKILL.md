---
name: search-results-highlighting
title: "Safe Substring Match Highlighting (`<mark>`)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Search & Filtering"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard", "XSS Prevention"]
tags: ["search-highlight", "mark", "security", "search-ui"]
---

# Safe Substring Match Highlighting (`<mark>`)

> **Domain**: Modern Interfaces / Search & Filtering · **Difficulty**: Foundational

## Summary

Highlight matching query fragments inside search results using semantic `<mark>` tags split safely in JSX without `dangerouslySetInnerHTML`.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard, XSS Prevention
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark
- **Tags**: search-highlight, mark, security, search-ui

## Implementation Pattern

```tsx
export function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return <>{parts.map((p, i) => p.toLowerCase() === q.toLowerCase()
    ? <mark key={i} className="bg-sky-400/25 text-sky-200 rounded px-0.5">{p}</mark>
    : <span key={i}>{p}</span>)}</>;
}
```

## Common Pitfalls to Avoid

- Passing unescaped user regex characters (like `(` or `[`) into `new RegExp(query)` crashes the search UI
- Injecting `<mark>` via `innerHTML` opens XSS vulnerabilities when highlighting untrusted text

## Verification Checklist

- [ ] Query strings are regex-escaped before splitting
- [ ] Rendered purely via React/DOM nodes with zero raw HTML injection
