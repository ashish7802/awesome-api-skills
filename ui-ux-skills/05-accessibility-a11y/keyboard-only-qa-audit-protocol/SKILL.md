---
name: keyboard-only-qa-audit-protocol
title: "Manual Keyboard-Only QA Audit Protocol"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessibility Testing"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.1 Keyboard", "WCAG 2.2 SC 2.1.2 No Keyboard Trap"]
tags: ["keyboard-testing", "qa", "no-keyboard-trap", "audit"]
---

# Manual Keyboard-Only QA Audit Protocol

> **Domain**: Accessibility (a11y) / Accessibility Testing · **Difficulty**: Foundational

## Summary

Unplug the mouse and complete every core user journey using only Tab, Shift+Tab, Enter, Space, Arrow keys, and Escape to expose traps, missing focus rings, and dead controls.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.1 Keyboard, WCAG 2.2 SC 2.1.2 No Keyboard Trap
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html
- **Tags**: keyboard-testing, qa, no-keyboard-trap, audit

## Implementation Pattern

```md
1. Press Tab from URL bar → verify Skip Link or first nav control shows clear focus ring.
2. Open Search (Cmd+K) → ArrowDown/ArrowUp → Enter opens modal → Escape closes cleanly.
3. Verify focus returns to opener and never gets trapped inside any widget.
```

## Common Pitfalls to Avoid

- Testing only mouse hover/click hides completely broken clickable `<div>` cards and missing Escape handlers
- Forgetting to test `Shift+Tab` backward navigation exposes focus-obscured sticky header bugs

## Verification Checklist

- [ ] 100% of interactive controls are reachable and operable via keyboard alone
- [ ] Zero keyboard traps exist across modals, editors, and embedded widgets
