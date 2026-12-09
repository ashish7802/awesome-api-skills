---
name: mental-models-conceptual-mapping
title: "Mental Models & Natural Control Mapping"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Interaction Principles"
difficulty: Intermediate
version: "1.0.0"
standards: ["Don Norman Design Principles", "NN/g"]
tags: ["mental-models", "natural-mapping", "controls", "intuition"]
---

# Mental Models & Natural Control Mapping

> **Domain**: Design Principles / Interaction Principles · **Difficulty**: Intermediate

## Summary

Align control layout and direction with physical and spatial intuition (e.g., slider right increases, left arrow goes back, card actions sit on the card).

## Authoritative Standards & Reference

- **Standards**: Don Norman Design Principles, NN/g
- **Reference**: https://www.nngroup.com/articles/mental-models/
- **Tags**: mental-models, natural-mapping, controls, intuition

## Implementation Pattern

```html
<div class="flex items-center justify-between">
  <button type="button" aria-label="Previous step">← Back</button>
  <button type="button">Continue →</button>
</div>
```

## Common Pitfalls to Avoid

- Placing a "Next" button on the left side or putting a filter sidebar far away from the list it filters
- Using a toggle switch that looks "on" when the feature is actually disabled

## Verification Checklist

- [ ] Directional controls match spatial reading direction (Back left, Forward right in LTR)
- [ ] Controls sit directly adjacent to the specific object or panel they mutate
