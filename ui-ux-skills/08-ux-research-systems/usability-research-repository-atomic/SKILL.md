---
name: usability-research-repository-atomic
title: "Searchable Atomic UX Research Repository (Evidence → Insight → Decision)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Ops"
difficulty: Intermediate
version: "1.0.0"
standards: ["Atomic UX Research (Daniel Pidcock)"]
tags: ["research-ops", "atomic-research", "insights", "knowledge-management"]
---

# Searchable Atomic UX Research Repository (Evidence → Insight → Decision)

> **Domain**: UX Research & Systems / Design Ops · **Difficulty**: Intermediate

## Summary

Organize usability findings into tagged, searchable atomic insights linking raw video/quote Evidence → synthesized Insight → product Decision so new engineers and designers never repeat forgotten research.

## Authoritative Standards & Reference

- **Standards**: Atomic UX Research (Daniel Pidcock)
- **Reference**: https://www.nngroup.com/articles/research-repositories/
- **Tags**: research-ops, atomic-research, insights, knowledge-management

## Implementation Pattern

```ts
export interface AtomicInsight {
  id: string;
  date: string;
  evidence: string[];   // Participant quotes / metrics
  insight: string;      // Synthesized behavioral pattern
  decision: string;     // Shipped UI change or backlog ticket
  tags: string[];       // e.g., ['search', 'mobile', 'onboarding']
}
```

## Common Pitfalls to Avoid

- Burying usability findings inside 60-slide PDF decks in private folders guarantees nobody reads them 2 weeks later
- Recording insights without timestamps so teams keep citing findings from an interface redesigned 2 years ago

## Verification Checklist

- [ ] Tags insights by feature area, user segment, and date
- [ ] Links every insight to the product decision or follow-up check it drove
