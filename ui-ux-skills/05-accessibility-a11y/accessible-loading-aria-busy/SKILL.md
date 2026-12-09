---
name: accessible-loading-aria-busy
title: "Communicating Async Loading (`aria-busy` & Status Announcements)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA 1.2 aria-busy"]
tags: ["aria-busy", "loading-a11y", "skeletons", "status"]
---

# Communicating Async Loading (`aria-busy` & Status Announcements)

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Foundational

## Summary

Set `aria-busy="true"` on updating sections while skeletons load and announce completion count once results populate so screen reader users aren’t left in silence.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA 1.2 aria-busy
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-busy
- **Tags**: aria-busy, loading-a11y, skeletons, status

## Implementation Pattern

```tsx
<section aria-busy={isLoading} aria-label="Search results">
  <div role="status" className="sr-only">
    {isLoading ? 'Loading skills...' : `Showing ${results.length} matching skills`}
  </div>
  {isLoading ? <SkeletonGrid /> : <ResultsGrid items={results} />}
</section>
```

## Common Pitfalls to Avoid

- Rendering 12 identical `role="status"` skeleton cards causes screen readers to announce "Loading" 12 times in a row
- Forgetting to set `aria-busy="false"` once loading resolves keeps assistive tech ignoring the updated section

## Verification Checklist

- [ ] Single `role="status"` summarizes loading and resolved result count cleanly
- [ ] Skeleton decorative blocks carry `aria-hidden="true"`
