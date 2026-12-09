---
name: nielsen-error-prevention
title: "Heuristic #5: Error Prevention Over Error Messages"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "error-prevention", "constraints", "poka-yoke"]
---

# Heuristic #5: Error Prevention Over Error Messages

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Intermediate

## Summary

Design constraints, input masks, sensible defaults, and pre-flight warnings that prevent mistakes before users can commit them.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/slips/
- **Tags**: heuristics, error-prevention, constraints, poka-yoke

## Implementation Pattern

```html
<!-- Constrain return date so users cannot pick a date earlier than departure -->
<input type="date" name="depart" min="2026-01-01" />
<input type="date" name="return" min="2026-01-05" />
```

## Common Pitfalls to Avoid

- Letting users select unavailable past dates in a booking calendar only to reject them on Submit
- Using identical button colors for "Delete Workspace" and "Save Settings"

## Verification Checklist

- [ ] Input constraints (`min`, `max`, `inputmode`, disabled invalid ranges) block impossible selections
- [ ] Destructive actions are visually isolated and clearly styled as danger
