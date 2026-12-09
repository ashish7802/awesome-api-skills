---
name: kanban-board-columns
title: "Kanban Workflow Board & WIP Column Caps"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Workspace Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.7 Dragging Movements"]
tags: ["kanban", "board", "columns", "workflow"]
---

# Kanban Workflow Board & WIP Column Caps

> **Domain**: Modern Interfaces / Workspace Patterns · **Difficulty**: Intermediate

## Summary

Organize multi-stage tasks in horizontally scrollable fixed-width columns with card counts, WIP limit warnings, and keyboard move menus alongside drag-and-drop.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.7 Dragging Movements
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- **Tags**: kanban, board, columns, workflow

## Implementation Pattern

```css
.kanban-board {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 320px);
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}
```

## Common Pitfalls to Avoid

- Requiring drag-and-drop as the ONLY way to move a card across columns violates WCAG 2.2 SC 2.5.7
- Letting 40 cards stretch one column vertically off screen without independent column scroll containers

## Verification Checklist

- [ ] Every card offers a keyboard-accessible "Move to column" action menu in addition to dragging
- [ ] Columns display item count and snap cleanly during horizontal scroll on touch devices
