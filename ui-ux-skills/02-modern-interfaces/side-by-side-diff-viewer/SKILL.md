---
name: side-by-side-diff-viewer
title: "Unified & Split Code/Text Diff Viewer UI"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.1", "Developer Tool UX"]
tags: ["diff-viewer", "code-review", "developer-ui", "ins-del"]
---

# Unified & Split Code/Text Diff Viewer UI

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Intermediate

## Summary

Present additions and removals using semantic `<ins>`/`<del>` cues, explicit `+`/`-` prefixes (not color alone), line numbers, and hunk collapse controls.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.1, Developer Tool UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ins
- **Tags**: diff-viewer, code-review, developer-ui, ins-del

## Implementation Pattern

```html
<pre class="font-mono text-xs leading-6 overflow-x-auto"><code>
<span class="block bg-rose-500/10 text-rose-300 px-3">- const validAgents = ['codex'];</span>
<span class="block bg-emerald-500/10 text-emerald-300 px-3">+ const validAgents = ['codex-cli'];</span>
</code></pre>
```

## Common Pitfalls to Avoid

- Distinguishing added vs removed lines purely by red/green background without `+` / `-` markers fails red-green color blindness
- Making line numbers user-selectable causes copy-pasting code from a diff to include line numbers

## Verification Checklist

- [ ] Line numbers apply `user-select: none` so copied code stays clean
- [ ] Switch between Unified (mobile default) and Split (wide desktop) layouts seamlessly
