---
name: page-title-spa-announcements
title: "Dynamic Document `<title>` & SPA Route Change Announcements"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.2 Page Titled"]
tags: ["document-title", "spa-a11y", "route-change", "screen-readers"]
---

# Dynamic Document `<title>` & SPA Route Change Announcements

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Intermediate

## Summary

Update `document.title` accurately on every SPA view switch ("UI/UX Skills — Awesome API Skills") and shift focus or announce view changes cleanly for screen reader users.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.2 Page Titled
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html
- **Tags**: document-title, spa-a11y, route-change, screen-readers

## Implementation Pattern

```ts
useEffect(() => {
  const labels: Record<string, string> = {
    home: 'Awesome API Skills',
    catalog: 'API Skills Catalog — Awesome API Skills',
    uiux: 'UI/UX Skills Library — Awesome API Skills',
    graph: 'Knowledge Graph — Awesome API Skills',
  };
  document.title = labels[activeTab] ?? 'Awesome API Skills';
}, [activeTab]);
```

## Common Pitfalls to Avoid

- Keeping a static `document.title` across every view makes browser tabs, history, and screen reader window titles indistinguishable
- Putting the brand name first on every tab ("Awesome API Skills — ...") hides the unique view name in narrow browser tabs

## Verification Checklist

- [ ] Specific view name comes first, followed by app name
- [ ] Route/tab switches update `document.title` synchronously
