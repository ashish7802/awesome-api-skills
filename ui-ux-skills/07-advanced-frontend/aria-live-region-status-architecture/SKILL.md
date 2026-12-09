---
name: aria-live-region-status-architecture
title: "Single Persistent Live Region Pattern for SPA Announcements"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA 1.2 Live Regions"]
tags: ["aria-live", "spa-announcer", "accessibility", "react"]
---

# Single Persistent Live Region Pattern for SPA Announcements

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Intermediate

## Summary

Mount one persistent `role="status" aria-live="polite" aria-atomic="true"` announcer node in the app shell and update its text content cleanly on filter counts, copy confirmations, and route changes so screen readers never drop announcements.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA 1.2 Live Regions
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions
- **Tags**: aria-live, spa-announcer, accessibility, react

## Implementation Pattern

```tsx
export function LiveAnnouncer({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Conditionally mounting `<div aria-live="polite">{msg}</div>` only when `msg` is truthy causes NVDA and VoiceOver to miss the announcement completely—the container must exist in the DOM BEFORE its text updates
- Using `aria-live="assertive"` for routine filter count updates interrupts screen readers aggressively

## Verification Checklist

- [ ] Live region element stays permanently mounted in the DOM
- [ ] Uses `polite` for routine status updates and `assertive` strictly for urgent errors
