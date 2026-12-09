---
name: code-block-workbench-ui
title: "Developer Code Block with Language Header & Copy Feedback"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Foundational
version: "1.0.0"
standards: ["Developer Documentation UX"]
tags: ["code-block", "copy-button", "syntax", "docs"]
---

# Developer Code Block with Language Header & Copy Feedback

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Foundational

## Summary

Render syntax blocks inside a crisp headered frame showing filename/language, horizontal scroll containment, and accessible Copy button with 2-second confirmation.

## Authoritative Standards & Reference

- **Standards**: Developer Documentation UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/pre
- **Tags**: code-block, copy-button, syntax, docs

## Implementation Pattern

```tsx
<div className="rounded-xl border border-slate-800 bg-[#060a12] overflow-hidden">
  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 text-xs font-mono text-slate-400">
    <span>{filename}</span>
    <button type="button" onClick={handleCopy}>{copied ? 'Copied!' : 'Copy'}</button>
  </div>
  <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-200"><code>{code}</code></pre>
</div>
```

## Common Pitfalls to Avoid

- Omitting `overflow-x-auto` on `<pre>` causes long code lines to break page width on mobile
- Including shell prompt `$ ` characters inside the copied text forces developers to manually delete `$ ` after pasting

## Verification Checklist

- [ ] Copy button copies clean executable code without shell prompts or line numbers
- [ ] Copy button announces or displays clear "Copied!" confirmation
