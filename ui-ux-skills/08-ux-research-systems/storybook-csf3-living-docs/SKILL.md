---
name: storybook-csf3-living-docs
title: "Living Component Documentation with Storybook CSF3 & Interaction Tests"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Intermediate
version: "1.0.0"
standards: ["Storybook Component Story Format 3"]
tags: ["storybook", "csf3", "documentation", "interaction-testing"]
---

# Living Component Documentation with Storybook CSF3 & Interaction Tests

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Intermediate

## Summary

Document every component variant, edge case (empty, long text, RTL, error, disabled), and interactive keyboard flow in Component Story Format 3 (`play` functions) so documentation stays automatically verified in CI.

## Authoritative Standards & Reference

- **Standards**: Storybook Component Story Format 3
- **Reference**: https://storybook.js.org/docs/api/csf
- **Tags**: storybook, csf3, documentation, interaction-testing

## Implementation Pattern

```ts
export const EmptySearchState = {
  args: { skills: [], initialQuery: 'nonexistent-query' },
  parameters: { docs: { description: { story: 'Displays clear empty state with one-click filter reset.' } } }
};
```

## Common Pitfalls to Avoid

- Writing stories only for the "happy path" leaves 120-character titles, missing icons, and loading skeletons untested until production
- Allowing component documentation to live in an outdated wiki detached from real rendered components

## Verification Checklist

- [ ] Every shared component includes stories for default, dense/overflowing text, loading, error, and disabled states
- [ ] Accessibility addon (`@storybook/addon-a11y`) runs axe checks against every story
