---
name: aria-live-polite-vs-assertive
title: "WAI-ARIA Live Regions (`polite` vs `assertive` / `role=\"status\"` vs `role=\"alert\"`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA 1.2 Live Regions"]
tags: ["aria-live", "role-status", "role-alert", "screen-readers"]
---

# WAI-ARIA Live Regions (`polite` vs `assertive` / `role="status"` vs `role="alert"`)

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Intermediate

## Summary

Mount live region containers early in the DOM and inject updates using `aria-live="polite"` (`role="status"`) for routine updates and `role="alert"` strictly for urgent errors.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA 1.2 Live Regions
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions
- **Tags**: aria-live, role-status, role-alert, screen-readers

## Implementation Pattern

```tsx
{/* Keep the live container mounted continuously; update inner text when state changes */}
<div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
  {announcement}
</div>
```

## Common Pitfalls to Avoid

- Conditionally mounting `<div aria-live="polite">Saved!</div>` at the exact same tick as the text fails to announce in several screen reader / browser combinations—keep the region mounted beforehand
- Overusing `aria-live="assertive"` interrupts the screen reader mid-sentence for trivial notices

## Verification Checklist

- [ ] Live region node stays mounted in DOM before dynamic messages populate it
- [ ] Uses `polite` for search counts and save confirmations; reserves `alert` for critical errors
