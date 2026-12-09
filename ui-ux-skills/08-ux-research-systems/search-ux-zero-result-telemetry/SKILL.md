---
name: search-ux-zero-result-telemetry
title: "Zero-Result Search Query Analysis & Synonym Mapping"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Baymard Site Search UX Guidelines"]
tags: ["search-ux", "synonyms", "zero-results", "findability"]
---

# Zero-Result Search Query Analysis & Synonym Mapping

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Intermediate

## Summary

Analyze frequent zero-result queries and expand search indexes with natural user synonyms (e.g., mapping `"a11y"` → accessibility, `"dark mode"` → theming, `"modal"` → dialog) so users find answers using their own vocabulary.

## Authoritative Standards & Reference

- **Standards**: Baymard Site Search UX Guidelines
- **Reference**: https://www.nngroup.com/articles/search-log-analysis/
- **Tags**: search-ux, synonyms, zero-results, findability

## Implementation Pattern

```ts
const SYNONYMS: Record<string, string[]> = {
  a11y: ['accessibility', 'wcag', 'aria'],
  modal: ['dialog', 'overlay', 'popover'],
  dark: ['theme', 'color-scheme', 'light-dark']
};
export function expandSearchTokens(raw: string): string[] {
  const base = raw.toLowerCase().trim().split(/s+/).filter(Boolean);
  return Array.from(new Set(base.flatMap((t) => [t, ...(SYNONYMS[t] ?? [])])));
}
```

## Common Pitfalls to Avoid

- Matching only the exact title string causes searches for `"a11y"` or `"tab order"` to return 0 results even when 50 relevant accessibility skills exist
- Ignoring search query typos and pluralization

## Verification Checklist

- [ ] Indexes title, ID, summary, tags, domain, subdomain, and standards together
- [ ] Provides helpful suggestions or one-click filter reset on zero-result states
