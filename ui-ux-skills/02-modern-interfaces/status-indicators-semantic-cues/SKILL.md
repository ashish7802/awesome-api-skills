---
name: status-indicators-semantic-cues
title: "Semantic Status Badges with Icon + Text Cues"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.1"]
tags: ["status", "badges", "health", "indicators"]
---

# Semantic Status Badges with Icon + Text Cues

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Communicate operational health (Healthy, Degraded, Failed, Pending) using distinct shapes/icons paired with concise single-word labels and soft tinted backgrounds.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.1
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Tags**: status, badges, health, indicators

## Implementation Pattern

```tsx
const STATUS_META = {
  healthy: { label: 'Healthy', icon: '●', cls: 'text-emerald-400 bg-emerald-500/15' },
  degraded: { label: 'Degraded', icon: '▲', cls: 'text-amber-300 bg-amber-500/15' },
  failed: { label: 'Failed', icon: '■', cls: 'text-rose-400 bg-rose-500/15' },
} as const;
```

## Common Pitfalls to Avoid

- Pulsing animated dots on every static "Active" row distracts users—reserve pulse strictly for live in-progress streams
- Using bright saturated neon text on dark pills that fails 4.5:1 text contrast

## Verification Checklist

- [ ] Each status pairs distinct shape/icon + clear label + high-contrast text color
- [ ] Pulse animations are disabled under `prefers-reduced-motion`
