---
name: notification-center-inbox
title: "Notification Center & Unread Inbox Popover"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA", "Notification UX"]
tags: ["notifications", "inbox", "unread", "popover"]
---

# Notification Center & Unread Inbox Popover

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Intermediate

## Summary

Consolidate system alerts into a scannable bell popover with Unread/All filter tabs, "Mark all as read", and clear visual unread indicators.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA, Notification UX
- **Reference**: https://www.nngroup.com/articles/indicators-validations-notifications/
- **Tags**: notifications, inbox, unread, popover

## Implementation Pattern

```tsx
<button type="button" aria-label={`Notifications (${unread} unread)`} className="relative p-2 rounded-lg">
  <BellIcon aria-hidden="true" />
  {unread > 0 && (
    <span aria-hidden="true" className="absolute top-1 right-1 h-2 w-2 rounded-full bg-sky-400" />
  )}
</button>
```

## Common Pitfalls to Avoid

- Displaying a glaring red badge "99+" that users cannot clear in one click causes notification fatigue
- Marking every item read immediately on opening the popover before the user actually reads them

## Verification Checklist

- [ ] Bell trigger exposes exact unread count in its `aria-label`
- [ ] Provides one-click "Mark all as read" and per-item read toggle
