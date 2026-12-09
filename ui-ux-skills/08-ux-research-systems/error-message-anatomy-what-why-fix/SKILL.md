---
name: error-message-anatomy-what-why-fix
title: "Actionable Error Message Anatomy (What Happened + Why + How to Fix)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Error-Message Guidelines", "WCAG 2.2 SC 3.3.3"]
tags: ["error-messages", "ux-writing", "recovery", "forms"]
---

# Actionable Error Message Anatomy (What Happened + Why + How to Fix)

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Foundational

## Summary

Craft every inline validation and system error message with three concise parts: plain-language statement of what went wrong, specific cause when helpful, and the exact next step to recover without losing entered data.

## Authoritative Standards & Reference

- **Standards**: NN/g Error-Message Guidelines, WCAG 2.2 SC 3.3.3
- **Reference**: https://www.nngroup.com/articles/error-message-guidelines/
- **Tags**: error-messages, ux-writing, recovery, forms

## Implementation Pattern

```markdown
- **Weak**: "Invalid input."
- **Strong**: "Skill ID must use lowercase letters, numbers, and hyphens only (for example, `stripe-webhooks`)."
```

## Common Pitfalls to Avoid

- Saying "Something went wrong" with no retry button, cause, or support code leaves users completely stuck
- Blaming the user ("You entered an invalid date") instead of stating the expected format neutrally

## Verification Checklist

- [ ] Every error explains how to resolve it in <= 2 scannable sentences
- [ ] Preserves all user-entered form data so they never re-type from scratch
