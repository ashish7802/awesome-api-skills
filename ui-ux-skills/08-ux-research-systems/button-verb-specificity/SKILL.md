---
name: button-verb-specificity
title: "Unambiguous Action Verbs on Buttons & Confirmation Dialogs"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Foundational
version: "1.0.0"
standards: ["Apple HIG Buttons", "NN/g Confirmation Dialogs"]
tags: ["button-copy", "microcopy", "confirmations", "ux-writing"]
---

# Unambiguous Action Verbs on Buttons & Confirmation Dialogs

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Foundational

## Summary

Label primary and destructive buttons with specific `Verb + Object` pairs ("Delete Webhook", "Discard Draft", "Keep Editing") rather than vague `"OK"` / `"Yes"` / `"Cancel"` pairs that trigger accidental clicks.

## Authoritative Standards & Reference

- **Standards**: Apple HIG Buttons, NN/g Confirmation Dialogs
- **Reference**: https://www.nngroup.com/articles/confirmation-dialog/
- **Tags**: button-copy, microcopy, confirmations, ux-writing

## Implementation Pattern

```tsx
<div className="flex justify-end gap-3">
  <button type="button" onClick={onCancel}>Keep Editing</button>
  <button type="button" onClick={onConfirm} className="bg-rose-600 text-white px-4 py-2 rounded-lg">
    Discard Unsaved Changes
  </button>
</div>
```

## Common Pitfalls to Avoid

- Presenting "Cancel subscription? [Cancel] [OK]" leaves users guessing whether "Cancel" cancels the subscription or cancels the modal!
- Writing 7-word sentences inside buttons wraps awkwardly on mobile screens

## Verification Checklist

- [ ] Zero `"OK"` / `"Yes"` / `"Submit"` generic buttons in destructive or branching dialogs
- [ ] Keep button labels concise (1–3 words, `Verb` or `Verb + Noun`)
