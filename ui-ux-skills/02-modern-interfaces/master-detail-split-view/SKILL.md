---
name: master-detail-split-view
title: "Master-Detail Split Workspace"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Layout Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Responsive Layout Patterns", "Apple HIG"]
tags: ["master-detail", "split-view", "inbox", "inspector"]
---

# Master-Detail Split Workspace

> **Domain**: Modern Interfaces / Layout Patterns · **Difficulty**: Intermediate

## Summary

Display a scrollable index rail beside a live detail inspector on desktop while seamlessly transitioning to single-pane drill-down on mobile.

## Authoritative Standards & Reference

- **Standards**: Responsive Layout Patterns, Apple HIG
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/split-views
- **Tags**: master-detail, split-view, inbox, inspector

## Implementation Pattern

```css
.master-detail {
  display: grid;
  grid-template-columns: minmax(280px, 340px) minmax(0, 1fr);
  height: calc(100dvh - 4rem);
}
.master-pane, .detail-pane { overflow-y: auto; }
```

## Common Pitfalls to Avoid

- Scrolling the entire document instead of independent panes loses the user’s position in the master list
- Leaving the detail pane completely blank on desktop before selection feels broken—preselect the first item or show a clear overview

## Verification Checklist

- [ ] Selected master item stays clearly highlighted with `aria-current="true"`
- [ ] Mobile view provides an explicit Back button from detail to master list
