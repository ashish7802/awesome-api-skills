---
name: progressive-disclosure
title: "Progressive Disclosure Architecture"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Information Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g", "WAI-ARIA APG"]
tags: ["progressive-disclosure", "cognitive-load", "details", "complexity"]
---

# Progressive Disclosure Architecture

> **Domain**: Design Principles / Information Architecture · **Difficulty**: Foundational

## Summary

Reveal essential information first and defer advanced options or secondary details behind explicit disclosure controls.

## Authoritative Standards & Reference

- **Standards**: NN/g, WAI-ARIA APG
- **Reference**: https://www.nngroup.com/articles/progressive-disclosure/
- **Tags**: progressive-disclosure, cognitive-load, details, complexity

## Implementation Pattern

```html
<details class="rounded-lg border border-slate-800 p-4">
  <summary class="cursor-pointer font-medium text-white">Advanced webhook headers</summary>
  <div class="mt-3 space-y-2 text-sm text-slate-300">
    <label>Custom Retry Header <input type="text" name="retryHeader" /></label>
  </div>
</details>
```

## Common Pitfalls to Avoid

- Hiding required form fields inside collapsed accordions so users hit mysterious validation errors
- Nesting more than 2 levels of progressive disclosure causes users to lose orientation

## Verification Checklist

- [ ] All mandatory inputs are visible by default without expanding disclosures
- [ ] Disclosure triggers clearly state what hidden controls they reveal
