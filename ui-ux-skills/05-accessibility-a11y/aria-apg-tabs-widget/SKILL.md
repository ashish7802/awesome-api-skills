---
name: aria-apg-tabs-widget
title: "WAI-ARIA APG Tabs Pattern (`tablist`, `tab`, `tabpanel`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Tabs"]
tags: ["aria-tabs", "tablist", "tabpanel", "apg"]
---

# WAI-ARIA APG Tabs Pattern (`tablist`, `tab`, `tabpanel`)

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Intermediate

## Summary

Wire tab bars with `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, and matching `role="tabpanel"` with `aria-labelledby` plus ArrowLeft/ArrowRight navigation.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Tabs
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- **Tags**: aria-tabs, tablist, tabpanel, apg

## Implementation Pattern

```html
<div role="tablist" aria-label="Skill sections">
  <button role="tab" id="tab-guide" aria-selected="true" aria-controls="panel-guide" tabindex="0">Guide</button>
  <button role="tab" id="tab-raw" aria-selected="false" aria-controls="panel-raw" tabindex="-1">Raw</button>
</div>
<div role="tabpanel" id="panel-guide" aria-labelledby="tab-guide">...</div>
```

## Common Pitfalls to Avoid

- Using `role="tab"` for primary site navigation links instead of `<nav><a href>`—tabs switch views within the same panel, links navigate routes
- Forgetting `aria-selected` or leaving inactive tabs in the main Tab order

## Verification Checklist

- [ ] Each `tab` links to its `tabpanel` via `aria-controls` / `aria-labelledby`
- [ ] ArrowLeft, ArrowRight, Home, and End switch tabs cleanly
