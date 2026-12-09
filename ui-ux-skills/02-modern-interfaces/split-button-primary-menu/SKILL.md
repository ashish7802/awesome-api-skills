---
name: split-button-primary-menu
title: "Split Action Button (Primary Default + Secondary Menu)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Menu Button APG"]
tags: ["split-button", "menu-button", "actions", "toolbar"]
---

# Split Action Button (Primary Default + Secondary Menu)

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Unite a frequent primary action ("Merge pull request") with an adjacent caret menu trigger for alternative modes ("Squash and merge", "Rebase") without cluttering the toolbar.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Menu Button APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
- **Tags**: split-button, menu-button, actions, toolbar

## Implementation Pattern

```html
<div class="inline-flex rounded-lg overflow-hidden border border-sky-400/40">
  <button type="button" class="bg-sky-500 px-4 py-2 text-xs font-semibold text-white">Deploy Production</button>
  <button type="button" aria-haspopup="menu" aria-expanded="false" aria-label="More deploy options"
    class="bg-sky-600 px-2.5 py-2 text-white border-l border-sky-400/30">▾</button>
</div>
```

## Common Pitfalls to Avoid

- Making the caret trigger narrower than 32px causes accidental clicks on the primary submit half
- Forgetting `aria-label` on the caret half makes the second button nameless

## Verification Checklist

- [ ] Clear hairline divider separates primary button from secondary menu trigger
- [ ] Menu supports ArrowUp/ArrowDown/Escape keyboard navigation
