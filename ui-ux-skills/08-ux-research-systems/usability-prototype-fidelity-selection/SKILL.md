---
name: usability-prototype-fidelity-selection
title: "Right-Sized Prototyping Fidelity (Paper → Lo-Fi → Code Prototype)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Research"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Prototyping Fidelity Guidelines"]
tags: ["prototyping", "fidelity", "wireframes", "validation"]
---

# Right-Sized Prototyping Fidelity (Paper → Lo-Fi → Code Prototype)

> **Domain**: UX Research & Systems / UX Research · **Difficulty**: Foundational

## Summary

Match prototype fidelity strictly to the question being answered: use quick lo-fi wireframes to test navigation and concept flow (inviting candid structural feedback), and interactive HTML/React prototypes to test real keyboard, search, and motion ergonomics.

## Authoritative Standards & Reference

- **Standards**: NN/g Prototyping Fidelity Guidelines
- **Reference**: https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/
- **Tags**: prototyping, fidelity, wireframes, validation

## Implementation Pattern

```markdown
### Fidelity Selection Rule
- **Concept / Flow / IA**: Low-fidelity clickable wireframe (fast to discard & iterate).
- **Typography / Contrast / Visual Hierarchy**: High-fidelity static or interactive frame.
- **Search Speed / Keyboard Nav / Responsive Reflow**: Real coded browser prototype.
```

## Common Pitfalls to Avoid

- Spending 2 weeks polishing pixel-perfect Figma animations before verifying whether users even understand the workflow
- Testing real keyboard navigation or responsive fluid grids inside static image slides instead of a real browser

## Verification Checklist

- [ ] Tests structural flows early with disposable low-fidelity layouts
- [ ] Validates real responsive layout, focus rings, and typing latency in an actual browser
