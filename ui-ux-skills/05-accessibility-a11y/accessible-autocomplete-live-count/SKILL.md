---
name: accessible-autocomplete-live-count
title: "Announcing Filtered Search & Autocomplete Result Counts"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Combobox APG", "WCAG 2.2 SC 4.1.3 Status Messages"]
tags: ["status-messages", "wcag-4-1-3", "search-a11y", "aria-live"]
---

# Announcing Filtered Search & Autocomplete Result Counts

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Intermediate

## Summary

Pair live filter bars and comboboxes with a debounced polite status announcement ("14 skills found" / "No matching skills") so blind users hear filter feedback immediately.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Combobox APG, WCAG 2.2 SC 4.1.3 Status Messages
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- **Tags**: status-messages, wcag-4-1-3, search-a11y, aria-live

## Implementation Pattern

```tsx
<output aria-live="polite" aria-atomic="true" className="text-xs font-mono text-slate-400">
  Showing {filtered.length} of {total} skills
</output>
```

## Common Pitfalls to Avoid

- Updating search result grids silently without a live `<output>` leaves blind users thinking typing did nothing
- Announcing every character immediately while the user is still typing fast—debounce announcements slightly (~300ms) for remote searches

## Verification Checklist

- [ ] Visible result count lives inside `<output aria-live="polite">`
- [ ] Zero-result states clearly announce that 0 items matched
