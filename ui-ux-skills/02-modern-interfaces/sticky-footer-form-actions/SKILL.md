---
name: sticky-footer-form-actions
title: "Sticky Action Footer for Long Editors & Drawers"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX", "CSS Position Sticky"]
tags: ["sticky-footer", "forms", "drawers", "save-bar"]
---

# Sticky Action Footer for Long Editors & Drawers

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Foundational

## Summary

Pin Save/Cancel controls cleanly at the bottom of scrollable side drawers or long configuration screens with a subtle top border and dirty-state cue.

## Authoritative Standards & Reference

- **Standards**: Form UX, CSS Position Sticky
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- **Tags**: sticky-footer, forms, drawers, save-bar

## Implementation Pattern

```css
.drawer-shell { display: flex; flex-direction: column; height: 100%; }
.drawer-body { flex: 1; overflow-y: auto; padding: 1.5rem; }
.drawer-footer {
  flex-shrink: 0;
  border-top: 1px solid var(--border-subtle);
  background: var(--surface-1);
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
```

## Common Pitfalls to Avoid

- Making the entire drawer scroll as one container hides the Save button until users scroll to the bottom
- Allowing the Save button to remain ambiguously active when no changes were made or during in-flight submission

## Verification Checklist

- [ ] Drawer body scrolls independently between fixed header and fixed footer
- [ ] Footer indicates unsaved changes cleanly and disables submit while saving
