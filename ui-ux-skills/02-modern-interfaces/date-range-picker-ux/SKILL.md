---
name: date-range-picker-ux
title: "Date Range Picker with Quick Presets"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Advanced
version: "1.0.0"
standards: ["WAI-ARIA Grid", "Intl.DateTimeFormat"]
tags: ["date-picker", "date-range", "calendar", "analytics"]
---

# Date Range Picker with Quick Presets

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Advanced

## Summary

Pair calendar range selection with one-click relative presets ("Last 7 days", "Last 30 days", "This quarter") and direct typed ISO date input.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Grid, Intl.DateTimeFormat
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/
- **Tags**: date-picker, date-range, calendar, analytics

## Implementation Pattern

```ts
export const DATE_PRESETS = [
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last 90 days', days: 90 },
] as const;
```

## Common Pitfalls to Avoid

- Forcing users to click backward 360 months in a calendar widget to pick a birth date instead of allowing direct typing
- Ambiguous `03/04/2026` formatting confuses US (MM/DD) and international (DD/MM) audiences—display month names ("Mar 4, 2026")

## Verification Checklist

- [ ] Selected start, end, and in-range dates have distinct accessible states
- [ ] Keyboard arrow keys navigate calendar days and PageUp/PageDown switch months
