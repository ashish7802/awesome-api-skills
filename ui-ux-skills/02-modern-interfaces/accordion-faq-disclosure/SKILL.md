---
name: accordion-faq-disclosure
title: "Accessible Accordion & FAQ Disclosure List"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Content Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Accordion", "HTML Details"]
tags: ["accordion", "faq", "disclosure", "aria-expanded"]
---

# Accessible Accordion & FAQ Disclosure List

> **Domain**: Modern Interfaces / Content Patterns · **Difficulty**: Foundational

## Summary

Structure collapsible FAQ and filter sections using headings wrapping `<button aria-expanded aria-controls>` or native `<details>` with rotating chevron cues.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Accordion, HTML Details
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
- **Tags**: accordion, faq, disclosure, aria-expanded

## Implementation Pattern

```html
<div class="divide-y divide-slate-800 border-y border-slate-800">
  <details class="group py-4">
    <summary class="flex cursor-pointer list-none items-center justify-between font-medium text-white">
      <span>How are UI/UX skills structured?</span>
      <span class="transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
    </summary>
    <p class="mt-3 text-sm text-slate-300">Each skill ships SKILL.md and metadata.json with real code and checklists.</p>
  </details>
</div>
```

## Common Pitfalls to Avoid

- Forcing auto-collapse of open sections when users open a second section can cause jarring scroll jumps on long panels
- Using `<div>` triggers instead of `<button>` or `<summary>` breaks Space/Enter keyboard toggling

## Verification Checklist

- [ ] Triggers are native `<button>` or `<summary>` elements with clear expand/collapse rotation indicator
- [ ] Hidden content stays searchable via `hidden="until-found"` or native `<details>` in Chromium
