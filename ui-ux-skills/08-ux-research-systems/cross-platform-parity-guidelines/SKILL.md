---
name: cross-platform-parity-guidelines
title: "Platform-Idiomatic Cross-Platform UX Parity (Web, iOS, Android)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Intermediate
version: "1.0.0"
standards: ["Apple HIG", "Material Design 3", "W3C Web Standards"]
tags: ["cross-platform", "hig", "material-3", "platform-idioms"]
---

# Platform-Idiomatic Cross-Platform UX Parity (Web, iOS, Android)

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Intermediate

## Summary

Keep brand tokens, terminology, and core capabilities consistent across Web, iOS, and Android while respecting native platform idioms (iOS swipe-back & bottom tabs, Android Predictive Back & Material surfaces, Web keyboard shortcuts & URLs).

## Authoritative Standards & Reference

- **Standards**: Apple HIG, Material Design 3, W3C Web Standards
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/
- **Tags**: cross-platform, hig, material-3, platform-idioms

## Implementation Pattern

```markdown
### Share vs Adapt Matrix
- **Share 100%**: Semantic token intent, information architecture, copy vocabulary, data schemas.
- **Adapt per Platform**: Navigation transitions, native date/share pickers, keyboard shortcuts (Cmd vs Ctrl), touch target norms.
```

## Common Pitfalls to Avoid

- Porting iOS-only visual chrome verbatim onto Desktop Web (e.g., non-scrollable fake mobile navbars on 1440px monitors) feels foreign and wastes screen space
- Displaying `⌘K` on Windows/Linux machines instead of detecting `Ctrl+K`

## Verification Checklist

- [ ] Detects macOS vs Windows/Linux to display accurate `⌘` vs `Ctrl` keyboard shortcut hints
- [ ] Uses native browser/OS pickers and share sheets where idiomatic
