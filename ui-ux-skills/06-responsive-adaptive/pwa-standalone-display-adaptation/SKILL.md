---
name: pwa-standalone-display-adaptation
title: "PWA Standalone Display Mode Adaptation (`display-mode: standalone`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Intermediate
version: "1.0.0"
standards: ["Web App Manifest", "CSS Media Queries Level 5"]
tags: ["pwa", "standalone", "display-mode", "app-shell"]
---

# PWA Standalone Display Mode Adaptation (`display-mode: standalone`)

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Intermediate

## Summary

Detect installed PWA mode via `@media (display-mode: standalone)` to hide redundant browser install banners and render explicit in-app Back navigation where browser chrome is absent.

## Authoritative Standards & Reference

- **Standards**: Web App Manifest, CSS Media Queries Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/display-mode
- **Tags**: pwa, standalone, display-mode, app-shell

## Implementation Pattern

```css
@media (display-mode: standalone) {
  .install-app-banner { display: none; }
  .app-header { padding-top: max(0.5rem, env(safe-area-inset-top)); }
}
```

## Common Pitfalls to Avoid

- Showing an "Install App" prompt inside the already-installed standalone PWA
- Relying exclusively on the browser’s Back button on deep sub-pages when running in standalone mode

## Verification Checklist

- [ ] Hides install prompts in standalone mode and honors top/bottom safe-area insets
- [ ] Provides explicit in-app navigation back from detail screens
