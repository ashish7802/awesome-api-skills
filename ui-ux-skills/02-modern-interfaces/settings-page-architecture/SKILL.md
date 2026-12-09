---
name: settings-page-architecture
title: "Structured Settings & Danger Zone Architecture"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Workspace Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["SaaS UX Patterns"]
tags: ["settings", "danger-zone", "forms", "saas"]
---

# Structured Settings & Danger Zone Architecture

> **Domain**: Modern Interfaces / Workspace Patterns · **Difficulty**: Foundational

## Summary

Organize account/project settings into anchored category sections, explicit Save feedback per section, and a visually isolated red Danger Zone at the bottom.

## Authoritative Standards & Reference

- **Standards**: SaaS UX Patterns
- **Reference**: https://www.nngroup.com/articles/confirmation-dialog/
- **Tags**: settings, danger-zone, forms, saas

## Implementation Pattern

```html
<section aria-labelledby="danger-heading" class="rounded-xl border border-rose-500/35 bg-rose-950/20 p-5">
  <h2 id="danger-heading" class="text-sm font-bold text-rose-300">Danger Zone</h2>
  <p class="text-xs text-slate-300 mt-1">Permanently delete this project and all associated API keys.</p>
  <button type="button" class="mt-4 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold">Delete Project</button>
</section>
```

## Common Pitfalls to Avoid

- Putting a single "Save" button at the very bottom of a 4-screen-tall settings page hides unsaved edits
- Allowing instant 1-click workspace deletion without naming the resource to confirm

## Verification Checklist

- [ ] Each settings card either auto-saves with status confirmation or has its own local Save button
- [ ] Irreversible Danger Zone actions are separated at the bottom with explicit confirmation
