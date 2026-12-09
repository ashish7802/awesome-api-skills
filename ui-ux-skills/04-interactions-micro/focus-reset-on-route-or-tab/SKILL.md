---
name: focus-reset-on-route-or-tab
title: "Predictable Focus & State Reset on Context Switch"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Intermediate
version: "1.0.0"
standards: ["React State Hygiene", "Keyboard UX"]
tags: ["state-reset", "modal-tabs", "focus", "bugs"]
---

# Predictable Focus & State Reset on Context Switch

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Intermediate

## Summary

Reset stale modal sub-tabs, local checklists, and search highlights whenever the inspected entity ID changes so users never land on orphaned tabs.

## Authoritative Standards & Reference

- **Standards**: React State Hygiene, Keyboard UX
- **Reference**: https://react.dev/learn/preserving-and-resetting-state
- **Tags**: state-reset, modal-tabs, focus, bugs

## Implementation Pattern

```tsx
useEffect(() => {
  setActiveTab('guide');
  setCheckedItems({});
}, [skill?.id]);
```

## Common Pitfalls to Avoid

- Clicking a connected skill inside a modal while on the "Code" tab leaves a blank body if the newly selected skill has no code tab
- Carrying checked checklist items from Skill A over onto Skill B

## Verification Checklist

- [ ] Entity-scoped modal state resets cleanly whenever `entity.id` changes (or uses `key={entity.id}`)
- [ ] Scrollable modal body resets `scrollTop = 0` when switching items
