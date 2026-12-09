---
name: multi-step-wizard-stepper
title: "Multi-Step Wizard & Progress Stepper"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA", "Form UX"]
tags: ["wizard", "stepper", "multi-step", "forms"]
---

# Multi-Step Wizard & Progress Stepper

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Split complex onboarding or checkout tasks into logical steps with clear progress state, Back/Next preservation, and per-step validation.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA, Form UX
- **Reference**: https://www.nngroup.com/articles/wizards/
- **Tags**: wizard, stepper, multi-step, forms

## Implementation Pattern

```tsx
<nav aria-label="Setup steps">
  <ol className="flex items-center gap-4">
    {steps.map((s, idx) => (
      <li key={s.id} aria-current={idx === current ? 'step' : undefined}>
        <span className="font-mono text-xs">{idx < current ? '✓' : idx + 1}</span> {s.label}
      </li>
    ))}
  </ol>
</nav>
```

## Common Pitfalls to Avoid

- Wiping previously entered fields when the user clicks Back to revise an earlier step
- Moving focus nowhere on step transition instead of shifting focus to the new step heading

## Verification Checklist

- [ ] Going Back preserves every entered value cleanly
- [ ] Completed steps allow direct review before final submission
