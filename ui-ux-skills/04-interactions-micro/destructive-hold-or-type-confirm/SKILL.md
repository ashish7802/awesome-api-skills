---
name: destructive-hold-or-type-confirm
title: "Typed Resource Name Confirmation for Irreversible Actions"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Error Prevention UX"]
tags: ["confirmation", "destructive", "safety", "forms"]
---

# Typed Resource Name Confirmation for Irreversible Actions

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Require users to type the exact workspace/project slug before enabling final irreversible deletion—never rely on habit-clicked generic "Yes" buttons.

## Authoritative Standards & Reference

- **Standards**: Error Prevention UX
- **Reference**: https://www.nngroup.com/articles/confirmation-dialog/
- **Tags**: confirmation, destructive, safety, forms

## Implementation Pattern

```tsx
const canConfirm = typedSlug.trim() === project.slug;
<input value={typedSlug} onChange={(e) => setTypedSlug(e.target.value)}
  aria-label={`Type ${project.slug} to confirm deletion`} placeholder={project.slug} />
<button type="button" disabled={!canConfirm} onClick={onDelete}>Permanently delete {project.slug}</button>
```

## Common Pitfalls to Avoid

- Making the project slug un-copyable or forcing case-sensitive punctuation traps without displaying the exact target string right above the box
- Using typed confirmation for trivial reversible actions like archiving a note

## Verification Checklist

- [ ] Displays exact target slug in monospace right above the confirmation field
- [ ] Reserved strictly for high-blast-radius irreversible operations
