---
name: cognitive-load-chunking-miller
title: "Information Chunking & Scannable Grouping (Hick’s & Miller’s Laws)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Chunking & Cognitive Load"]
tags: ["chunking", "cognitive-load", "hicks-law", "millers-law"]
---

# Information Chunking & Scannable Grouping (Hick’s & Miller’s Laws)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Foundational

## Summary

Reduce decision paralysis and working-memory strain by chunking dense option lists into 3–5 clear labeled groups, formatting long keys/numbers into spaced clusters (`4242 4242 4242`), and recommending a sensible default.

## Authoritative Standards & Reference

- **Standards**: NN/g Chunking & Cognitive Load
- **Reference**: https://www.nngroup.com/articles/chunking/
- **Tags**: chunking, cognitive-load, hicks-law, millers-law

## Implementation Pattern

```markdown
### Chunking in Practice
- **Dense**: 24 ungrouped settings checkboxes stacked in one vertical wall.
- **Chunked**: 4 clearly titled fieldsets (Display, Keyboard, Notifications, Privacy) with 4–6 related options each.
```

## Common Pitfalls to Avoid

- Misinterpreting Miller’s Law as a hard ban on > 7 menu items even when a well-grouped mega-menu or searchable catalog with 8 clear domains is far faster than deep nested submenus
- Removing whitespace between distinct groups so everything blurs into one undifferentiated block

## Verification Checklist

- [ ] Groups related controls under clear headings with generous outer spacing and tighter inner spacing
- [ ] Highlights recommended defaults on complex configuration panels
