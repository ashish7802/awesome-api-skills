---
name: interactive-sandbox-split-studio
title: "Live Editor + Tabbed Preview Workbench UI"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Intermediate
version: "1.0.0"
standards: ["Developer Tool UX"]
tags: ["playground", "studio", "live-preview", "workbench"]
---

# Live Editor + Tabbed Preview Workbench UI

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Intermediate

## Summary

Pair a schema/code editor pane with real-time diagnostic, preview, and output tabs plus curated one-click presets so users evaluate tooling in seconds.

## Authoritative Standards & Reference

- **Standards**: Developer Tool UX
- **Reference**: https://www.nngroup.com/articles/direct-manipulation/
- **Tags**: playground, studio, live-preview, workbench

## Implementation Pattern

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
  <section aria-label="Editor"><textarea value={source} onChange={onChange} spellCheck={false} /></section>
  <section aria-label="Live preview">{renderPreview(source)}</section>
</div>
```

## Common Pitfalls to Avoid

- Crashing the entire preview pane on a single intermediate JSON syntax keystroke instead of displaying a clear inline diagnostic banner
- Forgetting `spellCheck={false}` on code `<textarea>` covers JSON keys in distracting red squiggles

## Verification Checklist

- [ ] Malformed input degrades gracefully into inline parse diagnostics with zero unhandled exceptions
- [ ] Includes real one-click presets and stacks vertically cleanly on mobile
