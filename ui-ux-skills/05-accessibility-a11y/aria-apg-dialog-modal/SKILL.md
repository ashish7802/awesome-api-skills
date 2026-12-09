---
name: aria-apg-dialog-modal
title: "WAI-ARIA APG Accessible Modal Dialog Pattern"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Dialog Modal", "HTML Dialog"]
tags: ["aria-dialog", "modal", "aria-modal", "apg"]
---

# WAI-ARIA APG Accessible Modal Dialog Pattern

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Intermediate

## Summary

Implement dialogs with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus containment, Escape dismissal, and trigger focus restoration—or native `<dialog>`.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Dialog Modal, HTML Dialog
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- **Tags**: aria-dialog, modal, aria-modal, apg

## Implementation Pattern

```html
<div role="dialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
  <h2 id="dlg-title">Inspect Skill</h2>
  <p id="dlg-desc">Review integration steps, pitfalls, and checklist.</p>
  <button type="button" aria-label="Close dialog">×</button>
</div>
```

## Common Pitfalls to Avoid

- Omitting `aria-labelledby` causes screen readers to announce simply "dialog" with no title context
- Leaving background content reachable via screen reader virtual cursor (apply `inert` to app root or use native `<dialog>.showModal()`)

## Verification Checklist

- [ ] Has `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` pointing to visible heading
- [ ] Escape closes modal and returns focus to invoking trigger
