---
name: destructive-action-safety-tiers
title: "Proportionate Destructive Action Friction (Undo vs Confirm vs Type-to-Delete)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Confirmation Dialogs & Undo"]
tags: ["destructive-actions", "undo", "confirmation", "safety"]
---

# Proportionate Destructive Action Friction (Undo vs Confirm vs Type-to-Delete)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Intermediate

## Summary

Calibrate friction strictly to blast radius: low-impact reversible actions use immediate Undo toast (no modal), medium deletions use a clear verb-specific confirm dialog, and catastrophic permanent actions (deleting a workspace/database) require typing the resource name.

## Authoritative Standards & Reference

- **Standards**: NN/g Confirmation Dialogs & Undo
- **Reference**: https://www.nngroup.com/articles/confirmation-dialog/
- **Tags**: destructive-actions, undo, confirmation, safety

## Implementation Pattern

```markdown
### Destructive Friction Tiers
1. **Low Blast Radius (Archive / Remove Tag)**: Execute immediately + 6s Undo toast.
2. **Medium Blast Radius (Delete Draft / Revoke Key)**: Single modal with explicit verb ("Revoke Key") and secondary default focus.
3. **High Blast Radius (Delete Production Org)**: Typed name match (`type "acme-prod"`) + impact summary.
```

## Common Pitfalls to Avoid

- Putting a "Are you sure?" modal on every minor click trains users into muscle-memory clicking "Yes" without reading (habituation)
- Auto-focusing the red "Delete Forever" button inside a confirmation modal lets an accidental Enter press destroy data

## Verification Checklist

- [ ] Default focus in destructive modals lands on the safe Cancel/Close button, never Delete
- [ ] Reversible actions favor instant execution + Undo over nagging dialogs
