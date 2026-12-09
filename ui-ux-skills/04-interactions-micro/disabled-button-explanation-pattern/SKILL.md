---
name: disabled-button-explanation-pattern
title: "Explaining Disabled Actions (`aria-disabled` + Inline Reason)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Inclusive Design", "WAI-ARIA"]
tags: ["disabled-buttons", "aria-disabled", "forms", "clarity"]
---

# Explaining Disabled Actions (`aria-disabled` + Inline Reason)

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

Instead of muting a Submit button silently with zero clue why it is disabled, display concise helper guidance right beside it or validate inline on click.

## Authoritative Standards & Reference

- **Standards**: Inclusive Design, WAI-ARIA
- **Reference**: https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/
- **Tags**: disabled-buttons, aria-disabled, forms, clarity

## Implementation Pattern

```tsx
<div className="space-y-1.5">
  <button type="submit" aria-describedby={!isValid ? 'submit-hint' : undefined}>Save Configuration</button>
  {!isValid && <p id="submit-hint" className="text-xs text-slate-400">Enter a valid HTTPS webhook URL to save.</p>}
</div>
```

## Common Pitfalls to Avoid

- Disabling a Submit button on a 15-field form with no indication which field is incomplete leaves users hunting blindly
- Putting tooltips on `disabled` HTML buttons fails in browsers because disabled buttons suppress pointer events

## Verification Checklist

- [ ] Prefers allowing submit to highlight exact missing fields over silent disabled buttons on long forms
- [ ] When disabled is genuinely required (e.g., empty selection or typed delete confirmation), states the exact condition nearby
