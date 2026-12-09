---
name: shneiderman-eight-golden-rules
title: "Shneiderman's Eight Golden Rules of UI"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Intermediate
version: "1.0.0"
standards: ["HCI / Shneiderman"]
tags: ["shneiderman", "hci", "heuristics", "interaction-design"]
---

# Shneiderman's Eight Golden Rules of UI

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Intermediate

## Summary

Apply Shneiderman’s classic interaction principles: consistency, universal usability, informative feedback, closure dialogs, error prevention, easy reversal, internal locus of control, and reduced memory load.

## Authoritative Standards & Reference

- **Standards**: HCI / Shneiderman
- **Reference**: https://www.cs.umd.edu/users/ben/goldenrules.html
- **Tags**: shneiderman, hci, heuristics, interaction-design

## Implementation Pattern

```ts
export interface UndoableCommand<T> {
  label: string;
  apply: (state: T) => T;
  revert: (state: T) => T;
} // Supports easy reversal of actions (Rule 6) and user locus of control (Rule 7)
```

## Common Pitfalls to Avoid

- Triggering unexpected automatic page reloads or modal popups that strip away the user’s sense of control
- Failing to give explicit closure after multi-step workflows complete

## Verification Checklist

- [ ] Users initiate state transitions rather than being surprised by unrequested auto-navigations
- [ ] Destructive or bulk edits support reversal via Undo or history stack
