---
name: shift-click-range-selection
title: "Multi-Selection with Shift+Click Range & Ctrl/Cmd Toggle"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Desktop & Enterprise UX"]
tags: ["shift-click", "range-select", "multi-select", "tables"]
---

# Multi-Selection with Shift+Click Range & Ctrl/Cmd Toggle

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Intermediate

## Summary

Support desktop productivity selection patterns: anchor last clicked row index so Shift+Click selects the contiguous range cleanly without highlighting accidental DOM text.

## Authoritative Standards & Reference

- **Standards**: Desktop & Enterprise UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/shiftKey
- **Tags**: shift-click, range-select, multi-select, tables

## Implementation Pattern

```ts
export function selectRange<T extends string>(orderedIds: T[], anchorIdx: number, targetIdx: number): T[] {
  const [start, end] = anchorIdx < targetIdx ? [anchorIdx, targetIdx] : [targetIdx, anchorIdx];
  return orderedIds.slice(start, end + 1);
}
```

## Common Pitfalls to Avoid

- Shift+Click triggers jarring blue browser text selection across 15 table rows unless checkbox labels suppress selection on shift-click
- Forgetting to update the anchor index on normal clicks causes unexpected range jumps

## Verification Checklist

- [ ] Shift+Click selects inclusive range between last interacted row and current row
- [ ] Accessible individual checkboxes remain operable without modifier keys
