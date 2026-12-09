---
name: activity-timeline-feed
title: "Chronological Activity & Audit Timeline Feed"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["Semantic HTML Lists"]
tags: ["timeline", "activity-feed", "audit-log", "history"]
---

# Chronological Activity & Audit Timeline Feed

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Render audit trails, deployments, and comment streams along a continuous vertical rail with grouped day headers, actor avatars, and concise diffs.

## Authoritative Standards & Reference

- **Standards**: Semantic HTML Lists
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time
- **Tags**: timeline, activity-feed, audit-log, history

## Implementation Pattern

```html
<ol class="relative border-l border-slate-800 pl-6 space-y-5">
  <li>
    <span class="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-sky-400" aria-hidden="true"></span>
    <p class="text-sm text-slate-200"><strong>Maya</strong> deployed <code class="font-mono">v2.4.1</code></p>
    <time datetime="2026-11-18T14:22:00Z" class="text-xs text-slate-400">12 minutes ago</time>
  </li>
</ol>
```

## Common Pitfalls to Avoid

- Rendering timestamps without `<time datetime="...">` breaks machine readability and exact timestamp inspection
- Flooding activity feeds with noisy low-value micro-events without grouping or event-type filters

## Verification Checklist

- [ ] Timeline uses an ordered list `<ol>` and semantic `<time>` elements
- [ ] Verbose logs support filtering by actor or event category
