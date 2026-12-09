---
name: open-closed-card-sorting
title: "Information Architecture Validation via Open & Closed Card Sorting"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Card Sorting Methodology"]
tags: ["card-sorting", "information-architecture", "taxonomy", "navigation"]
---

# Information Architecture Validation via Open & Closed Card Sorting

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Intermediate

## Summary

Run Open Card Sorting (participants group topics and invent labels) to discover natural mental categories, followed by Closed Card Sorting (participants place items into proposed domain names) to validate navigation taxonomies.

## Authoritative Standards & Reference

- **Standards**: NN/g Card Sorting Methodology
- **Reference**: https://www.nngroup.com/articles/card-sorting-definition/
- **Tags**: card-sorting, information-architecture, taxonomy, navigation

## Implementation Pattern

```markdown
### Card Sort Study Parameters
- **Deck Size**: 30–60 representative items (short, concrete labels without identical leading words).
- **Sample**: 15–30 participants for reliable similarity matrix clustering.
- **Output**: Dendrogram agreement % + outlier cards requiring clearer labels or cross-links.
```

## Common Pitfalls to Avoid

- Giving cards identical keyword prefixes ("API Auth", "API Billing", "API Search") causes participants to sort mechanically by wording rather than meaning
- Stopping after card sorting without validating findability via Tree Testing

## Verification Checklist

- [ ] Uses Open Sort to generate categories and Closed Sort to validate fixed navigation buckets
- [ ] Reviews low-agreement (< 60%) items for ambiguous terminology
