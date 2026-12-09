---
name: automated-axe-playwright-a11y
title: "Automated Accessibility Testing with `axe-core` & Playwright"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessibility Testing"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 AA", "Deque axe-core"]
tags: ["axe-core", "playwright", "automated-testing", "ci"]
---

# Automated Accessibility Testing with `axe-core` & Playwright

> **Domain**: Accessibility (a11y) / Accessibility Testing · **Difficulty**: Intermediate

## Summary

Integrate `@axe-core/playwright` checks across key routes and open modal states in CI to catch missing labels, contrast regressions, and invalid ARIA automatically.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 AA, Deque axe-core
- **Reference**: https://playwright.dev/docs/accessibility-testing
- **Tags**: axe-core, playwright, automated-testing, ci

## Implementation Pattern

```ts
import AxeBuilder from '@axe-core/playwright';
// Inside Playwright test:
const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
  .analyze();
expect(results.violations).toEqual([]);
```

## Common Pitfalls to Avoid

- Assuming 0 `axe-core` violations equals 100% WCAG compliance—automated tools catch ~30–50% of issues; manual keyboard and screen reader testing is still essential
- Testing only the initial home screen while never opening modals, dropdowns, or error states

## Verification Checklist

- [ ] Runs axe checks against all major tabs, open dialogs, and form error states
- [ ] Pairs automated CI checks with manual Tab/Shift+Tab/Escape walkthroughs
