---
name: nielsen-match-real-world
title: "Heuristic #2: Match Between System and Real World"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "copywriting", "mental-models", "clarity"]
---

# Heuristic #2: Match Between System and Real World

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Speak the user’s domain language using familiar concepts, natural sorting, and human-readable dates rather than raw database jargon.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/match-system-real-world/
- **Tags**: heuristics, copywriting, mental-models, clarity

## Implementation Pattern

```ts
export function formatRelativeDate(date: Date): string {
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (Math.abs(diffSec) < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
  return rtf.format(Math.round(diffSec / 3600), 'hour');
}
```

## Common Pitfalls to Avoid

- Exposing internal database column names like "E_AUTH_401_TOKEN_NIL" directly to end users
- Using developer-centric labels like "Boolean Flag" instead of plain language ("Enable notifications")

## Verification Checklist

- [ ] UI labels and error messages use plain domain vocabulary with zero internal error codes as primary text
- [ ] Timestamps pair human-friendly relative phrasing with exact absolute tooltips
