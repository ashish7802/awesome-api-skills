---
name: visual-regression-testing-playwright
title: "Automated Visual Regression Testing Across Viewports & States"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Quality Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["Playwright Visual Comparisons"]
tags: ["visual-regression", "playwright", "screenshots", "qa"]
---

# Automated Visual Regression Testing Across Viewports & States

> **Domain**: UX Research & Systems / Quality Engineering · **Difficulty**: Intermediate

## Summary

Catch unintended CSS cascade regressions, overflow clipping, and alignment shifts automatically using Playwright `toHaveScreenshot()` across desktop (`1440px`) and mobile (`390px`) with animations paused.

## Authoritative Standards & Reference

- **Standards**: Playwright Visual Comparisons
- **Reference**: https://playwright.dev/docs/test-snapshots
- **Tags**: visual-regression, playwright, screenshots, qa

## Implementation Pattern

```ts
await expect(page).toHaveScreenshot('catalog-desktop.png', {
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
  fullPage: false
});
```

## Common Pitfalls to Avoid

- Capturing visual baselines without freezing dates, dynamic timestamps, or pulsing animations produces flaky CI failures
- Testing only `1440px` desktop misses broken mobile nav wraps and clipped modals

## Verification Checklist

- [ ] Runs visual checks at both desktop (`1440x900`) and mobile (`390x844`) viewports
- [ ] Disables CSS transitions/animations and masks live timestamps during snapshot capture
