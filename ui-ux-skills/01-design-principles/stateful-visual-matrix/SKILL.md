---
name: stateful-visual-matrix
title: "Complete Interactive State Matrix (Rest, Hover, Focus, Active, Disabled)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Interaction Principles"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 State Layers", "WCAG 2.2"]
tags: ["states", "hover", "focus-visible", "disabled"]
---

# Complete Interactive State Matrix (Rest, Hover, Focus, Active, Disabled)

> **Domain**: Design Principles / Interaction Principles · **Difficulty**: Foundational

## Summary

Design explicit, distinguishable visual states for every interactive control: default, hover, focus-visible, active/pressed, selected, loading, and disabled.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 State Layers, WCAG 2.2
- **Reference**: https://m3.material.io/foundations/interaction/states/overview
- **Tags**: states, hover, focus-visible, disabled

## Implementation Pattern

```css
.btn {
  background: var(--accent);
  transition: background-color 140ms ease, transform 100ms ease;
}
.btn:hover:not(:disabled) { background: var(--accent-hover); }
.btn:active:not(:disabled) { transform: scale(0.98); }
.btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.btn:disabled { opacity: 0.45; pointer-events: none; }
```

## Common Pitfalls to Avoid

- Removing `:focus` outline without defining `:focus-visible` makes keyboard navigation invisible
- Omitting `:active` feedback leaves touch users unsure whether their tap registered

## Verification Checklist

- [ ] All 5 core states (rest, hover, focus-visible, active, disabled) are visibly distinct
- [ ] Disabled controls clearly communicate non-interactivity and never trigger hover lift effects
