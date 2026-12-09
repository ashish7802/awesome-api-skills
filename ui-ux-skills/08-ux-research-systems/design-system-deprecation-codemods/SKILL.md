---
name: design-system-deprecation-codemods
title: "Non-Breaking Design System Versioning & Deprecation Lifecycle"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems Governance"
difficulty: Advanced
version: "1.0.0"
standards: ["SemVer 2.0.0"]
tags: ["semver", "deprecation", "codemods", "governance"]
---

# Non-Breaking Design System Versioning & Deprecation Lifecycle

> **Domain**: UX Research & Systems / Design Systems Governance · **Difficulty**: Advanced

## Summary

Evolve shared UI libraries smoothly using Semantic Versioning, `@deprecated` JSDoc annotations with migration targets, dual-prop compatibility windows, and automated AST codemods so product teams upgrade without fear.

## Authoritative Standards & Reference

- **Standards**: SemVer 2.0.0
- **Reference**: https://semver.org/
- **Tags**: semver, deprecation, codemods, governance

## Implementation Pattern

```ts
export interface ButtonProps {
  /** Preferred visual intent */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @deprecated Use variant="primary" instead. Removed in v3.0. */
  isPrimary?: boolean;
}
```

## Common Pitfalls to Avoid

- Renaming component props in minor releases breaks dozens of product screens and causes teams to pin outdated design system versions forever
- Deprecating an API without documenting or automating the exact replacement path

## Verification Checklist

- [ ] Maintains backward-compatible prop aliases across at least one minor release with clear JSDoc deprecation notices
- [ ] Ships changelog migration examples for every major breaking change
