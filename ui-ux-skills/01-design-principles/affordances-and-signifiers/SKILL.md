---
name: affordances-and-signifiers
title: "Affordances & Perceptible Signifiers"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Interaction Principles"
difficulty: Foundational
version: "1.0.0"
standards: ["Don Norman Design Principles", "NN/g"]
tags: ["affordance", "signifiers", "norman", "usability"]
---

# Affordances & Perceptible Signifiers

> **Domain**: Design Principles / Interaction Principles · **Difficulty**: Foundational

## Summary

Communicate exactly how every element can be interacted with using unmistakable visual signifiers (hover, cursor, handles, underlines).

## Authoritative Standards & Reference

- **Standards**: Don Norman Design Principles, NN/g
- **Reference**: https://www.nngroup.com/articles/signifiers-not-affordances/
- **Tags**: affordance, signifiers, norman, usability

## Implementation Pattern

```css
a.prose-link { text-decoration: underline; text-underline-offset: 0.2em; color: var(--link); }
.drag-handle { cursor: grab; color: var(--fg-muted); }
.drag-handle:active { cursor: grabbing; }
button:disabled { opacity: 0.45; cursor: not-allowed; }
```

## Common Pitfalls to Avoid

- Removing link underlines in body copy so users cannot tell links from colored emphasis text
- Hiding drag-and-drop reorder capability without a visible grip handle signifier

## Verification Checklist

- [ ] Inline text links are underlined or unmistakably differentiated without relying on hover alone
- [ ] Draggable, resizable, and expandable controls expose clear visual handles
