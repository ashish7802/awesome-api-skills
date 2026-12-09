---
name: avatar-stack-presence
title: "Overlapping Avatar Stack & Presence Indicators"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Collaboration UI"
difficulty: Foundational
version: "1.0.0"
standards: ["Collaboration UI", "CSS"]
tags: ["avatars", "presence", "collaboration", "overlap"]
---

# Overlapping Avatar Stack & Presence Indicators

> **Domain**: Modern Interfaces / Collaboration UI · **Difficulty**: Foundational

## Summary

Display collaborator groups cleanly using overlapped circular avatars with crisp canvas ring cutouts, initials fallback, and a `+N` overflow counter.

## Authoritative Standards & Reference

- **Standards**: Collaboration UI, CSS
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img
- **Tags**: avatars, presence, collaboration, overlap

## Implementation Pattern

```html
<div class="flex items-center -space-x-2" aria-label="4 active collaborators">
  <img src="/a1.jpg" alt="Alex Rivera" class="h-8 w-8 rounded-full ring-2 ring-[#090d16] object-cover" />
  <span class="h-8 w-8 rounded-full ring-2 ring-[#090d16] bg-slate-800 text-xs font-mono flex items-center justify-center">+3</span>
</div>
```

## Common Pitfalls to Avoid

- Failing to render clean initials fallback when user avatar images 404 leaves broken image icons
- Omitting a ring cutout matching the parent background makes overlapping avatars visually mash together

## Verification Checklist

- [ ] Every avatar uses `object-fit: cover` and has deterministic initials fallback
- [ ] Group wrapper or individual avatars expose collaborator names to assistive tech
