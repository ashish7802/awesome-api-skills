---
name: optimistic-search-empty-suggestions
title: "Zero-State Recent Searches & Suggested Queries"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen Heuristic #6", "Search UX"]
tags: ["search-ux", "recent-searches", "suggestions", "empty-query"]
---

# Zero-State Recent Searches & Suggested Queries

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Foundational

## Summary

Populate an empty search modal with recent queries, popular tags, or quick-jump actions so clicking Search is immediately productive even before typing.

## Authoritative Standards & Reference

- **Standards**: Nielsen Heuristic #6, Search UX
- **Reference**: https://www.nngroup.com/articles/site-search-suggestions/
- **Tags**: search-ux, recent-searches, suggestions, empty-query

## Implementation Pattern

```ts
export function pushRecentSearch(query: string, list: string[], max = 5): string[] {
  const clean = query.trim();
  if (!clean) return list;
  return [clean, ...list.filter((q) => q.toLowerCase() !== clean.toLowerCase())].slice(0, max);
}
```

## Common Pitfalls to Avoid

- Showing a blank void inside `Cmd+K` until the user types 3 characters wastes valuable discovery space
- Storing sensitive passwords or raw tokens in `localStorage` recent search lists

## Verification Checklist

- [ ] Empty search state shows curated quick-start suggestions or recent queries with a Clear option
- [ ] Recent history deduplicates case-insensitively and caps at 5–6 entries
