---
name: trust-signifiers-transparency
title: "Trust Signifiers & Transparent Proof Cues"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Credibility Guidelines"]
tags: ["trust", "credibility", "transparency", "verification"]
---

# Trust Signifiers & Transparent Proof Cues

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Intermediate

## Summary

Build immediate credibility with verifiable signals—exact timestamps, clear verification tiers, official source links, and honest empty/error states.

## Authoritative Standards & Reference

- **Standards**: NN/g Credibility Guidelines
- **Reference**: https://www.nngroup.com/articles/trustworthy-design/
- **Tags**: trust, credibility, transparency, verification

## Implementation Pattern

```html
<dl class="grid grid-cols-3 gap-4 text-xs font-mono">
  <div><dt class="text-slate-400">Schema</dt><dd class="text-emerald-400">Validated</dd></div>
  <div><dt class="text-slate-400">Verified</dt><dd class="text-slate-200">2026-11-18</dd></div>
  <div><dt class="text-slate-400">Source</dt><dd><a href="https://w3.org/TR/WCAG22/">WCAG 2.2</a></dd></div>
</dl>
```

## Common Pitfalls to Avoid

- Displaying fabricated metrics, fake testimonials, or hardcoded "99.99%" badges erodes developer trust instantly
- Hiding pricing, limits, or error causes behind vague marketing copy

## Verification Checklist

- [ ] All displayed metrics reflect real measured data or cite official published documentation
- [ ] Verification dates and authoritative references are directly inspectable
