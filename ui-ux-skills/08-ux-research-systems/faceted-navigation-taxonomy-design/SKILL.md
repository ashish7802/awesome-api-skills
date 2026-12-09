---
name: faceted-navigation-taxonomy-design
title: "Orthogonal Faceted Search & Filter Taxonomy Design"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Baymard Faceted Filtering Guidelines", "NN/g Filters vs Facets"]
tags: ["faceted-search", "filtering", "taxonomy", "catalog-ux"]
---

# Orthogonal Faceted Search & Filter Taxonomy Design

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Intermediate

## Summary

Structure multi-dimensional catalogs (such as 500+ skills) using mutually exclusive, collectively exhaustive (MECE) primary Domains paired with orthogonal secondary facets (Subdomain, Difficulty, Standard) and live result counts.

## Authoritative Standards & Reference

- **Standards**: Baymard Faceted Filtering Guidelines, NN/g Filters vs Facets
- **Reference**: https://www.nngroup.com/articles/filters-vs-facets/
- **Tags**: faceted-search, filtering, taxonomy, catalog-ux

## Implementation Pattern

```ts
// Orthogonal dimensions compose cleanly via AND across facets, OR within a facet:
// Domain (1 of 8) AND Subdomain (contextual) AND Difficulty (Foundational|Intermediate|Advanced) AND Search Query
```

## Common Pitfalls to Avoid

- Mixing orthogonal attributes (like "Advanced" and "CSS Grid" and "WCAG") into one flat category dropdown forces impossible categorization choices
- Hiding active filter chips or forgetting a one-click "Clear all filters" control traps users in 0-result views

## Verification Checklist

- [ ] Displays live item counts per primary domain and clear "Showing X of Y" feedback
- [ ] Resets pagination cleanly whenever any filter or search token changes
