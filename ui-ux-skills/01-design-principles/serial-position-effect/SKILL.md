---
name: serial-position-effect
title: "Serial Position Effect (Primacy & Recency)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["serial-position", "navigation", "primacy", "recency"]
---

# Serial Position Effect (Primacy & Recency)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Place the most critical navigation destinations at the far start and far end of navigation bars where recall is strongest.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/serial-position-effect/
- **Tags**: serial-position, navigation, primacy, recency

## Implementation Pattern

```html
<nav aria-label="Mobile bottom navigation" class="grid grid-cols-4">
  <a href="/home">Home</a>       <!-- Primacy slot -->
  <a href="/explore">Explore</a>
  <a href="/saved">Saved</a>
  <a href="/account">Profile</a> <!-- Recency slot -->
</nav>
```

## Common Pitfalls to Avoid

- Burying the primary workspace action or account/settings trigger in the middle of a 7-item bar
- Reordering navigation items dynamically between screens destroys spatial memory

## Verification Checklist

- [ ] Primary entry item occupies the first slot and utility/profile occupies the last slot
- [ ] Navigation ordering stays strictly consistent across all views
