---
name: navigation-labeling-consistency
title: "Navigation Label Consistency & Active Location Wayfinding"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.2 & SC 2.4.8", "NN/g Navigation Design"]
tags: ["wayfinding", "navigation", "aria-current", "page-title"]
---

# Navigation Label Consistency & Active Location Wayfinding

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Foundational

## Summary

Match navbar tab labels verbatim to the destination page’s `<h1>` heading and `<title>`, mark the active tab clearly with `aria-current="page"` and strong visual contrast, and keep top-level nav items to 5–7 concise single-line labels.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.2 & SC 2.4.8, NN/g Navigation Design
- **Reference**: https://www.nngroup.com/articles/navigation-you-are-here/
- **Tags**: wayfinding, navigation, aria-current, page-title

## Implementation Pattern

```tsx
<button
  type="button"
  aria-current={active ? 'page' : undefined}
  className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium ${
    active ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' : 'text-slate-300 hover:text-white'
  }`}
>
  {label}
</button>
```

## Common Pitfalls to Avoid

- Clicking a tab labeled "Studio" and landing on a page titled "Generator v2" causes momentary disorientation
- Letting a top-level navbar item wrap onto two vertical lines breaks header alignment and symmetry

## Verification Checklist

- [ ] Every nav label is concise (`1–2 words`), `whitespace-nowrap`, and matches its destination heading
- [ ] Updates `document.title` and sets `aria-current="page"` on active view changes
