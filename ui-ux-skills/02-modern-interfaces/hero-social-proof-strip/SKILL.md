---
name: hero-social-proof-strip
title: "Restrained Proof & Metrics Strip Below Hero"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Marketing & Conversion UI"
difficulty: Foundational
version: "1.0.0"
standards: ["Editorial Landing UX"]
tags: ["social-proof", "stats-strip", "hero", "trust"]
---

# Restrained Proof & Metrics Strip Below Hero

> **Domain**: Modern Interfaces / Marketing & Conversion UI · **Difficulty**: Foundational

## Summary

Anchor hero claims with a crisp, scannable 3–4 metric or partner strip using monospace tabular numbers and calm neutral dividers.

## Authoritative Standards & Reference

- **Standards**: Editorial Landing UX
- **Reference**: https://www.nngroup.com/articles/trustworthy-design/
- **Tags**: social-proof, stats-strip, hero, trust

## Implementation Pattern

```html
<dl class="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-800 rounded-xl border border-slate-800 bg-slate-900 p-4 text-center">
  <div class="p-2"><dt class="text-xs text-slate-400">API Skills</dt><dd class="text-2xl font-mono font-bold text-sky-400 tabular-nums">141</dd></div>
  <div class="p-2"><dt class="text-xs text-slate-400">UI/UX Skills</dt><dd class="text-2xl font-mono font-bold text-violet-400 tabular-nums">466</dd></div>
</dl>
```

## Common Pitfalls to Avoid

- Displaying full-color clashing third-party logos at wildly different visual weights steals focus from the hero CTA
- Inflating fake vanity counters undermines developer credibility

## Verification Checklist

- [ ] Every displayed number is real, verifiable, and formatted cleanly with `tabular-nums`
- [ ] Grid adapts cleanly from 2 columns on mobile to 4 columns on desktop without orphan cells
