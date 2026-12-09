---
name: read-only-summary-definition-list
title: "Structured Key-Value Inspector (`<dl>` Grid)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard"]
tags: ["definition-list", "metadata", "inspector", "semantics"]
---

# Structured Key-Value Inspector (`<dl>` Grid)

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Render entity metadata (owner, timestamps, region, protocol, version) using semantic `<dl>`, `<dt>`, and `<dd>` elements laid out in a crisp responsive grid.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl
- **Tags**: definition-list, metadata, inspector, semantics

## Implementation Pattern

```html
<dl class="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs">
  <div><dt class="text-slate-400 uppercase font-mono text-[10px]">Region</dt><dd class="text-white mt-0.5">us-east-1</dd></div>
  <div><dt class="text-slate-400 uppercase font-mono text-[10px]">Runtime</dt><dd class="text-white mt-0.5">Node 22 LTS</dd></div>
</dl>
```

## Common Pitfalls to Avoid

- Using bare nested `<div><span>` pairs loses programmatic term-to-value association for screen readers
- Leaving empty values completely blank instead of displaying a clear em-dash (`—`) or "Not configured"

## Verification Checklist

- [ ] Pairs every `<dt>` and `<dd>` inside a grouping `<div>` (valid HTML5) for clean CSS Grid alignment
- [ ] Empty values render a consistent fallback placeholder
