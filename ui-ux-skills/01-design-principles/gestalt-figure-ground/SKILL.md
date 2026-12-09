---
name: gestalt-figure-ground
title: "Gestalt Figure-Ground Separation"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Gestalt Principles", "CSS"]
tags: ["figure-ground", "overlays", "scrim", "depth"]
---

# Gestalt Figure-Ground Separation

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Separate foreground focal content and overlays from background canvas using luminance, elevation shadows, and backdrop scrims.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, CSS
- **Reference**: https://www.interaction-design.org/literature/topics/gestalt-principles
- **Tags**: figure-ground, overlays, scrim, depth

## Implementation Pattern

```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgb(9 13 22 / 72%);
  backdrop-filter: blur(4px);
}
.modal-surface {
  background: var(--surface-elevated);
  border: 1px solid var(--border-strong);
  box-shadow: 0 24px 64px rgb(0 0 0 / 55%);
}
```

## Common Pitfalls to Avoid

- Placing white text directly over bright hero photography without a gradient scrim destroys legibility
- Opening a modal without dimming the background leaves users unsure which layer is active

## Verification Checklist

- [ ] Overlays use a translucent dark scrim and stronger border/shadow to establish clear foreground separation
- [ ] Text placed over imagery always sits atop a scrim that guarantees >= 4.5:1 contrast
