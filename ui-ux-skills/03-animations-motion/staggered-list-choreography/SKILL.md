---
name: staggered-list-choreography
title: "Capped Staggered List Entrance Choreography"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["Material Design 3 Motion"]
tags: ["stagger", "list-animation", "choreography", "delay"]
---

# Capped Staggered List Entrance Choreography

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Stagger sibling card entrances by 25–45ms while capping total stagger delay at ~250ms so item #20 never leaves the user waiting.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Motion
- **Reference**: https://m3.material.io/styles/motion/overview
- **Tags**: stagger, list-animation, choreography, delay

## Implementation Pattern

```tsx
{items.map((item, idx) => (
  <li
    key={item.id}
    style={{ animationDelay: `${Math.min(idx, 6) * 35}ms` }}
    className="animate-fade-up"
  >
    {item.title}
  </li>
))}
```

## Common Pitfalls to Avoid

- Multiplying `idx * 80ms` on a 50-item list forces the bottom items to stay invisible for 4 full seconds
- Re-triggering entrance staggers on every single search keystroke makes live filtering feel sluggish

## Verification Checklist

- [ ] Stagger index is capped (`Math.min(idx, 6)`) so total wave completes inside 250ms
- [ ] Live filtering updates rows immediately without re-running entrance staggers
