---
name: figma-variables-modes-parity
title: "Figma Variables, Modes & Code Token 1:1 Parity"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Intermediate
version: "1.0.0"
standards: ["Figma Variables Architecture"]
tags: ["figma-variables", "modes", "handoff", "design-ops"]
---

# Figma Variables, Modes & Code Token 1:1 Parity

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Intermediate

## Summary

Map Figma Variable Collections and Modes (`Light`, `Dark`, `Compact`, `Comfortable`) identically to CSS custom property names and `data-theme`/`data-density` attributes to eliminate design-to-dev translation guesswork.

## Authoritative Standards & Reference

- **Standards**: Figma Variables Architecture
- **Reference**: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma
- **Tags**: figma-variables, modes, handoff, design-ops

## Implementation Pattern

```css
/* 1:1 match with Figma Collection "Semantic" (Modes: Dark / Light) */
[data-theme='dark'] {
  --surface-primary: #090d16;
  --surface-card: #0f172a;
  --border-default: #1e293b;
}
[data-theme='light'] {
  --surface-primary: #f8fafc;
  --surface-card: #ffffff;
  --border-default: #cbd5e1;
}
```

## Common Pitfalls to Avoid

- Using slash-separated Figma names like `Bg/Card/Hover` while engineering uses `--card-surface-alt` forces developers to guess tokens on every PR
- Leaving un-tokenized detached hex swatches in Figma frames causes subtle shade drift across screens

## Verification Checklist

- [ ] Token naming follows one shared taxonomy across Figma and CSS variables
- [ ] Design handoff specs reference semantic variable names rather than raw hex codes
