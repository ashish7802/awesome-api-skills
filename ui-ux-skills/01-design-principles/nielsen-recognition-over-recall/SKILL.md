---
name: nielsen-recognition-over-recall
title: "Heuristic #6: Recognition Rather Than Recall"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "recognition", "labels", "recent-items"]
---

# Heuristic #6: Recognition Rather Than Recall

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Keep relevant options, recent items, syntax hints, and field labels visible so users recognize choices instead of memorizing commands.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/recognition-and-recall/
- **Tags**: heuristics, recognition, labels, recent-items

## Implementation Pattern

```html
<label for="slug" class="block text-sm font-medium">Project slug</label>
<input id="slug" aria-describedby="slug-hint" placeholder="e.g. billing-api" />
<p id="slug-hint" class="text-xs text-slate-400">Lowercase letters, numbers, and hyphens only.</p>
```

## Common Pitfalls to Avoid

- Using placeholder text as the only field label causes users to forget what a field means once they start typing
- Requiring users to memorize keyboard shortcuts without displaying hint badges or a ? help sheet

## Verification Checklist

- [ ] Every form input retains a persistent visible label above or beside the field
- [ ] Search palettes surface recent queries and suggested categories before typing
