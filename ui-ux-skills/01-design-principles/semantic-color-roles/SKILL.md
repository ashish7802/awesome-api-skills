---
name: semantic-color-roles
title: "Semantic Color Role Taxonomy"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Design Tokens", "Material Design 3"]
tags: ["semantic-tokens", "theming", "color-roles", "maintainability"]
---

# Semantic Color Role Taxonomy

> **Domain**: Design Principles / Color Theory · **Difficulty**: Foundational

## Summary

Map UI elements to intent-based semantic tokens (surface, ink, border, accent, success, danger) instead of raw palette hex codes.

## Authoritative Standards & Reference

- **Standards**: W3C Design Tokens, Material Design 3
- **Reference**: https://m3.material.io/styles/color/roles
- **Tags**: semantic-tokens, theming, color-roles, maintainability

## Implementation Pattern

```css
:root {
  --color-bg-default: #ffffff;
  --color-fg-default: #0f172a;
  --color-border-subtle: #e2e8f0;
  --color-status-danger: #dc2626;
}
[data-theme="dark"] {
  --color-bg-default: #090d16;
  --color-fg-default: #f8fafc;
  --color-border-subtle: #1e293b;
  --color-status-danger: #f87171;
}
```

## Common Pitfalls to Avoid

- Hardcoding `text-gray-600` or `#334155` directly inside components breaks dark mode and high-contrast themes
- Naming tokens `--blue-bg` instead of `--surface-interactive` couples styling to a single brand hue

## Verification Checklist

- [ ] Components reference only semantic roles (fg, bg, border, status)
- [ ] Switching themes requires zero component-level CSS overrides
