---
name: micro-shake-error-feedback
title: "Subtle Horizontal Error Shake Micro-Feedback"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Animations", "WCAG 2.2 SC 3.3.1"]
tags: ["error-shake", "validation", "micro-interaction", "feedback"]
---

# Subtle Horizontal Error Shake Micro-Feedback

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Reinforce an invalid submit or wrong passcode with a brief, subtle 240ms horizontal oscillation paired with an explicit inline error message and `aria-invalid="true"`.

## Authoritative Standards & Reference

- **Standards**: CSS Animations, WCAG 2.2 SC 3.3.1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes
- **Tags**: error-shake, validation, micro-interaction, feedback

## Implementation Pattern

```css
@keyframes gentle-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
.input-shake { animation: gentle-shake 220ms ease-in-out; }
```

## Common Pitfalls to Avoid

- Using only a shake animation with no textual explanation leaves users baffled as to why submission failed
- Shaking an entire full-screen modal violently causes severe discomfort for vestibular-sensitive users

## Verification Checklist

- [ ] Shake amplitude stays small (<= 6px) and is scoped strictly to the specific input or compact control
- [ ] Always paired with an explicit inline error message linked via `aria-describedby`
