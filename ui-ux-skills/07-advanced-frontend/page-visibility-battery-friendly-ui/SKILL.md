---
name: page-visibility-battery-friendly-ui
title: "Battery-Friendly Polling & Animations via Page Visibility API"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Page Visibility Level 2"]
tags: ["visibilitychange", "battery", "polling", "performance"]
---

# Battery-Friendly Polling & Animations via Page Visibility API

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Intermediate

## Summary

Pause background intervals, live metric tickers, and `requestAnimationFrame` canvas loops when `document.hidden` becomes `true` via the `visibilitychange` event, resuming cleanly when the user returns.

## Authoritative Standards & Reference

- **Standards**: W3C Page Visibility Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
- **Tags**: visibilitychange, battery, polling, performance

## Implementation Pattern

```ts
useEffect(() => {
  const onVis = () => {
    if (document.hidden) pauseLoop();
    else resumeLoop();
  };
  document.addEventListener('visibilitychange', onVis);
  return () => document.removeEventListener('visibilitychange', onVis);
}, []);
```

## Common Pitfalls to Avoid

- Leaving 1-second `setInterval` polling running in 15 background browser tabs drains laptop batteries and triggers API rate limits
- Using `window.onblur` instead of `visibilitychange` pauses dashboards whenever the user clicks a second monitor while still watching the chart

## Verification Checklist

- [ ] Pauses expensive polling and WebGL/Canvas loops when `document.hidden === true`
- [ ] Triggers an immediate fresh sync when returning to a stale tab
