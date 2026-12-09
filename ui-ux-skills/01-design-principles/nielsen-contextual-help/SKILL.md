---
name: nielsen-contextual-help
title: "Heuristic #10: Contextual Help & Documentation"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "help", "documentation", "inline-hints"]
---

# Heuristic #10: Contextual Help & Documentation

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Intermediate

## Summary

Deliver concise, searchable, task-focused help right at the point of need via inline hints, popovers, and example snippets.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/help-and-documentation/
- **Tags**: heuristics, help, documentation, inline-hints

## Implementation Pattern

```html
<label for="cron">Schedule (Cron)</label>
<input id="cron" aria-describedby="cron-help" value="0 9 * * 1" />
<small id="cron-help">Runs every Monday at 09:00 UTC. <a href="/docs/cron">View examples</a></small>
```

## Common Pitfalls to Avoid

- Stuffing multi-paragraph instructions inside hover-only tooltips that vanish on touch devices
- Sending users away from an active form to an unindexed 50-page manual

## Verification Checklist

- [ ] Complex syntax fields show live human-readable previews right beneath the input
- [ ] Help links open concise task-oriented examples rather than marketing homepages
