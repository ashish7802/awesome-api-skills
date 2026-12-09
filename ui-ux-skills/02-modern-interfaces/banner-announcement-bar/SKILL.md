---
name: banner-announcement-bar
title: "Dismissible System Banner & Maintenance Notice"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Region / Status"]
tags: ["banner", "announcement", "alerts", "system-notice"]
---

# Dismissible System Banner & Maintenance Notice

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Foundational

## Summary

Display global system announcements (maintenance, offline status, deprecation) cleanly above main content with clear severity icon, action link, and dismiss persistence.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Region / Status
- **Reference**: https://m3.material.io/components/snackbar/overview
- **Tags**: banner, announcement, alerts, system-notice

## Implementation Pattern

```html
<div role="status" class="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between gap-4">
  <p>Scheduled database maintenance on Sunday 02:00 UTC (est. 10 min).</p>
  <button type="button" aria-label="Dismiss notice" class="text-amber-300 hover:text-white shrink-0">Dismiss</button>
</div>
```

## Common Pitfalls to Avoid

- Stacking 3 simultaneous top banners pushes the entire navbar and hero below the fold on mobile
- Re-showing a dismissed promo banner on every single route navigation

## Verification Checklist

- [ ] At most one global banner renders at a time
- [ ] Dismissal persists in storage keyed by announcement ID
