---
name: nielsen-error-recovery
title: "Heuristic #9: Diagnose and Recover from Errors"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics", "WCAG 2.2 SC 3.3.1"]
tags: ["heuristics", "errors", "recovery", "microcopy"]
---

# Heuristic #9: Diagnose and Recover from Errors

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Write plain-language error messages that state what failed, why it happened, and provide an immediate one-click recovery path.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics, WCAG 2.2 SC 3.3.1
- **Reference**: https://www.nngroup.com/articles/error-message-guidelines/
- **Tags**: heuristics, errors, recovery, microcopy

## Implementation Pattern

```tsx
<div role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-4 text-sm">
  <p className="font-semibold text-rose-200">Could not upload invoice.pdf (14.2 MB)</p>
  <p className="text-rose-200/80 mt-1">Files must be under 10 MB. Compress the PDF or upload a link instead.</p>
</div>
```

## Common Pitfalls to Avoid

- Displaying vague "Something went wrong" alerts with no actionable retry or explanation
- Clearing the entire form after a single field fails server validation

## Verification Checklist

- [ ] Error messages preserve all valid user input and pinpoint the exact invalid field
- [ ] Transient network errors expose an immediate Retry button
