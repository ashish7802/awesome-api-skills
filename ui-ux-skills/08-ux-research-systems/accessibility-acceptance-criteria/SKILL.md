---
name: accessibility-acceptance-criteria
title: "Shift-Left Accessibility Acceptance Criteria (A11y-AC) in Specs"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems Governance"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 AA", "W3C Accessibility Annotation Kit"]
tags: ["a11y-specs", "shift-left", "annotations", "acceptance-criteria"]
---

# Shift-Left Accessibility Acceptance Criteria (A11y-AC) in Specs

> **Domain**: UX Research & Systems / Design Systems Governance · **Difficulty**: Intermediate

## Summary

Embed explicit keyboard mappings, heading levels, landmark roles, focus-return targets, and live-region announcements directly into design annotations and PR tickets before a single line of code is written.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 AA, W3C Accessibility Annotation Kit
- **Reference**: https://www.w3.org/WAI/planning-and-managing/
- **Tags**: a11y-specs, shift-left, annotations, acceptance-criteria

## Implementation Pattern

```markdown
### Accessibility Acceptance Criteria (Skill Detail Modal)
- **Trigger**: Focus enters modal close button or title on open; returns to clicked Inspect button on close.
- **Keyboard**: `Escape` closes modal; `Tab` cycles interactive controls inside modal.
- **Semantics**: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` wired to skill title.
```

## Common Pitfalls to Avoid

- Treating accessibility as a post-launch QA audit catches structural semantic flaws when they are 10x more expensive to fix
- Annotating only colors while ignoring focus order and heading hierarchy

## Verification Checklist

- [ ] Design specs annotate heading levels (`H1`–`H3`), focus order, and modal focus return
- [ ] PR checklist verifies keyboard-only navigation before merge
