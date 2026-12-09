---
name: toast-vs-inline-notifications
title: "Toast Notifications vs Inline Feedback Architecture"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.2.1", "WAI-ARIA Live Regions"]
tags: ["toast", "notifications", "inline-feedback", "aria-live"]
---

# Toast Notifications vs Inline Feedback Architecture

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Intermediate

## Summary

Reserve auto-dismissing toasts for brief non-critical confirmations (with Undo when destructive) and keep validation/critical errors inline.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.2.1, WAI-ARIA Live Regions
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/alert/
- **Tags**: toast, notifications, inline-feedback, aria-live

## Implementation Pattern

```tsx
<div aria-live="polite" aria-atomic="true" className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
  {toasts.map((t) => (
    <div key={t.id} role="status" className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 shadow-xl">
      <span className="text-sm text-slate-100">{t.message}</span>
      <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss notification">×</button>
    </div>
  ))}
</div>
```

## Common Pitfalls to Avoid

- Putting critical multi-line form errors into a 3-second disappearing toast forces users to scramble to read before it vanishes
- Auto-dismissing toasts that contain interactive Undo buttons without pausing timer on hover/focus

## Verification Checklist

- [ ] Toasts pause auto-dismiss while hovered or keyboard-focused
- [ ] Critical failures and field validation errors always persist inline near the source
