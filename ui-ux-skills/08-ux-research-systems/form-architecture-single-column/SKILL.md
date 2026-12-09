---
name: form-architecture-single-column
title: "High-Completion Form Layout Architecture (Single-Column & Logical Grouping)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["Baymard Form Usability Benchmark", "NN/g Web Form Design"]
tags: ["forms", "single-column", "labels", "conversion"]
---

# High-Completion Form Layout Architecture (Single-Column & Logical Grouping)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Foundational

## Summary

Lay out forms in a single vertical column with top-aligned persistent `<label>`s, group related inputs inside `<fieldset><legend>`, match field widths to expected input lengths (e.g., ZIP/CVV), and mark optional fields cleanly.

## Authoritative Standards & Reference

- **Standards**: Baymard Form Usability Benchmark, NN/g Web Form Design
- **Reference**: https://www.nngroup.com/articles/web-form-design/
- **Tags**: forms, single-column, labels, conversion

## Implementation Pattern

```html
<fieldset class="space-y-4">
  <legend class="text-sm font-semibold text-white">Skill Metadata</legend>
  <div>
    <label for="skill-name" class="block text-xs font-medium text-slate-300 mb-1">Skill Name</label>
    <input id="skill-name" name="name" required class="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm" />
  </div>
</fieldset>
```

## Common Pitfalls to Avoid

- Using placeholder text instead of visible `<label>` elements forces users to forget what a field expects the moment they start typing
- Multi-column zigzag form layouts cause users to skip fields accidentally and double completion time

## Verification Checklist

- [ ] Every input has a permanently visible associated `<label>` (never placeholder-only)
- [ ] Uses single-column vertical flow except tightly coupled short pairs (e.g., First/Last Name or City/State/ZIP)
