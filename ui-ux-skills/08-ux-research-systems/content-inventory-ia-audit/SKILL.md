---
name: content-inventory-ia-audit
title: "Content Inventory & ROT (Redundant, Outdated, Trivial) IA Audit"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Information Architecture Practice (Rosenfeld & Morville)"]
tags: ["content-audit", "rot-analysis", "ia", "navigation"]
---

# Content Inventory & ROT (Redundant, Outdated, Trivial) IA Audit

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Intermediate

## Summary

Catalog every page, route, skill entry, and help article with owner, freshness date, and usage metrics—pruning Redundant, Outdated, and Trivial (ROT) pages so search relevance and navigation clarity stay sharp.

## Authoritative Standards & Reference

- **Standards**: Information Architecture Practice (Rosenfeld & Morville)
- **Reference**: https://www.nngroup.com/articles/content-inventory-spreadsheets/
- **Tags**: content-audit, rot-analysis, ia, navigation

## Implementation Pattern

```ts
export interface ContentAuditRow {
  path: string;
  owner: string;
  lastVerified: string;
  disposition: 'keep' | 'update' | 'merge' | 'archive';
  rotFlag?: 'redundant' | 'outdated' | 'trivial';
}
```

## Common Pitfalls to Avoid

- Continuously adding new docs and tabs without ever archiving outdated ones degrades internal search precision
- Deleting old URLs without 301 redirects or helpful fallbacks breaks external bookmarks

## Verification Checklist

- [ ] Identifies duplicate or overlapping catalog entries and consolidates them cleanly
- [ ] Assigns clear ownership and review cadence for living documentation
