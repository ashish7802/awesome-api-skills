---
name: browser-terminal-emulator-ui
title: "Interactive Browser CLI Terminal & Preset Runner UI"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Intermediate
version: "1.0.0"
standards: ["Developer Experience UI"]
tags: ["terminal", "cli-ui", "developer-tools", "interactive"]
---

# Interactive Browser CLI Terminal & Preset Runner UI

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Intermediate

## Summary

Build an authentic developer CLI simulator with quick-run command chips, clickable entity links in output, container-scoped auto-scroll, and live `performance.now()` metrics.

## Authoritative Standards & Reference

- **Standards**: Developer Experience UI
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
- **Tags**: terminal, cli-ui, developer-tools, interactive

## Implementation Pattern

```tsx
// Scroll ONLY the terminal container after user interaction — never scrollIntoView the entire page on mount
useEffect(() => {
  if (!hasInteractedRef.current || !containerRef.current) return;
  containerRef.current.scrollTop = containerRef.current.scrollHeight;
}, [logs]);
```

## Common Pitfalls to Avoid

- Calling `scrollIntoView()` on initial component mount yanks the user’s viewport abruptly to the bottom of the page
- Hardcoding fake millisecond timings destroys trust with technical users inspecting source code

## Verification Checklist

- [ ] Auto-scroll stays strictly inside the terminal log pane and never runs on initial mount
- [ ] Benchmark timings reflect genuine `performance.now()` execution measurements
