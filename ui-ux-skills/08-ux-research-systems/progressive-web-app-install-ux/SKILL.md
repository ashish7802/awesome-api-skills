---
name: progressive-web-app-install-ux
title: "Non-Intrusive PWA Install & Offline-Ready UX"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Product UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Web App Manifest", "web.dev PWA Install Patterns"]
tags: ["pwa", "offline-ux", "install-prompt", "resilience"]
---

# Non-Intrusive PWA Install & Offline-Ready UX

> **Domain**: UX Research & Systems / Product UX · **Difficulty**: Intermediate

## Summary

Offer PWA installation via a subtle, contextual "Install App" button inside the menu or settings after meaningful engagement (capturing `beforeinstallprompt`), and surface clear read-only cached indicators when `navigator.onLine` drops.

## Authoritative Standards & Reference

- **Standards**: W3C Web App Manifest, web.dev PWA Install Patterns
- **Reference**: https://web.dev/articles/promote-install
- **Tags**: pwa, offline-ux, install-prompt, resilience

## Implementation Pattern

```ts
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  setDeferredInstallPrompt(e); // reveal subtle Install action button in header/settings
});
```

## Common Pitfalls to Avoid

- Blocking first-time visitors with a giant full-screen "Install Our App Now!" modal drives immediate bounces
- Letting users submit forms while offline without queuing or warning that the device has lost connectivity

## Verification Checklist

- [ ] Surfaces install affordance unobtrusively without blocking content
- [ ] Provides honest offline status notice and preserves unsaved local drafts
