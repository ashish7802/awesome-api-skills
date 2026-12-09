---
name: nielsen-visibility-of-system-status
title: "Heuristic #1: Visibility of System Status"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "nielsen", "system-status", "feedback"]
---

# Heuristic #1: Visibility of System Status

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Keep users informed of current state, pending background work, save status, and network sync through timely, non-intrusive feedback.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/visibility-system-status/
- **Tags**: heuristics, nielsen, system-status, feedback

## Implementation Pattern

```tsx
<output aria-live="polite" className="text-xs font-mono text-slate-400">
  {status === 'saving' ? 'Saving changes…' : status === 'saved' ? 'All changes saved' : 'Unsaved edits'}
</output>
```

## Common Pitfalls to Avoid

- Submitting a form with no disabled loading state causes users to double-click and trigger duplicate charges
- Using vague spinners for multi-minute uploads instead of determinate byte/percentage progress

## Verification Checklist

- [ ] Every asynchronous mutation renders an explicit pending, success, or error state
- [ ] Status updates use aria-live="polite" so assistive tech hears state changes
