---
name: feedback-loops-state-clarity
title: "Immediate, Clear Micro-Feedback Loops"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Interaction Principles"
difficulty: Foundational
version: "1.0.0"
standards: ["Don Norman Design Principles"]
tags: ["feedback", "states", "confirmation", "usability"]
---

# Immediate, Clear Micro-Feedback Loops

> **Domain**: Design Principles / Interaction Principles · **Difficulty**: Foundational

## Summary

Close every user gesture with unmistakable visual confirmation—copy confirmation, filter counts, toggle transitions, and focus rings.

## Authoritative Standards & Reference

- **Standards**: Don Norman Design Principles
- **Reference**: https://www.nngroup.com/articles/response-times-3-important-limits/
- **Tags**: feedback, states, confirmation, usability

## Implementation Pattern

```tsx
<button type="button" onClick={handleCopy} aria-live="polite">
  {copied ? 'Copied to clipboard' : 'Copy snippet'}
</button>
```

## Common Pitfalls to Avoid

- Silent Copy buttons leave users wondering whether clipboard write actually succeeded
- Updating filtered list contents without displaying the live result count hides filter effects

## Verification Checklist

- [ ] Every action button (Copy, Save, Filter, Delete) provides immediate visible state feedback
- [ ] Transient confirmations revert cleanly after 2 seconds without shifting layout width
