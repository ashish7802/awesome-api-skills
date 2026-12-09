---
name: cognitive-load-management
title: "Intrinsic vs Extraneous Cognitive Load Reduction"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Cognitive Psychology"
difficulty: Intermediate
version: "1.0.0"
standards: ["Cognitive Load Theory", "NN/g"]
tags: ["cognitive-load", "usability", "focus", "clarity"]
---

# Intrinsic vs Extraneous Cognitive Load Reduction

> **Domain**: Design Principles / Cognitive Psychology · **Difficulty**: Intermediate

## Summary

Eliminate extraneous UI noise (competing styles, redundant explanations, unpredictable layouts) so mental energy goes strictly to the user’s task.

## Authoritative Standards & Reference

- **Standards**: Cognitive Load Theory, NN/g
- **Reference**: https://www.nngroup.com/articles/minimize-cognitive-load/
- **Tags**: cognitive-load, usability, focus, clarity

## Implementation Pattern

```tsx
// Show contextual inline preview instead of forcing users to calculate mentally
<p className="text-xs text-slate-400">
  Total billed annually: <strong className="text-white">$240/yr</strong> (saves $48 vs monthly)
</p>
```

## Common Pitfalls to Avoid

- Asking users to do mental math (e.g., unit conversion or annual savings) that the UI can compute instantly
- Displaying 5 simultaneous floating banners, chat launchers, and cookie modals on first load

## Verification Checklist

- [ ] The interface performs all routine calculations, formatting, and lookups automatically
- [ ] Only one focal overlay or announcement demands attention at a time
