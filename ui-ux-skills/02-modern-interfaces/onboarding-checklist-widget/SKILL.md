---
name: onboarding-checklist-widget
title: "Dismissible Interactive Onboarding Checklist"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Onboarding UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["Product Onboarding UX"]
tags: ["onboarding", "checklist", "activation", "progress"]
---

# Dismissible Interactive Onboarding Checklist

> **Domain**: Modern Interfaces / Onboarding UI · **Difficulty**: Intermediate

## Summary

Guide new users through 3–5 high-leverage activation steps with deep links, live completion checks, and an explicit collapse/dismiss option.

## Authoritative Standards & Reference

- **Standards**: Product Onboarding UX
- **Reference**: https://www.nngroup.com/articles/mobile-app-onboarding/
- **Tags**: onboarding, checklist, activation, progress

## Implementation Pattern

```tsx
<section aria-label="Getting started checklist" className="rounded-xl border border-slate-800 bg-slate-900 p-5">
  <div className="flex items-center justify-between">
    <h2 className="font-semibold text-white text-sm">Quickstart ({done}/{items.length})</h2>
    <button type="button" onClick={onDismiss} className="text-xs text-slate-400 hover:text-white">Dismiss</button>
  </div>
</section>
```

## Common Pitfalls to Avoid

- Forcing an unskippable 9-step tooltip product tour that blocks users from exploring the actual app
- Failing to auto-complete steps when the user performs the action outside the checklist

## Verification Checklist

- [ ] Checklist tracks real application state automatically
- [ ] Can be minimized or permanently dismissed at any time
