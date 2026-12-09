---
name: loading-feedback-doherty-thresholds
title: "Perceived Performance Thresholds (100ms / 400ms / 1s / 10s)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Response Time Limits", "Doherty Threshold"]
tags: ["perceived-performance", "response-times", "skeletons", "doherty-threshold"]
---

# Perceived Performance Thresholds (100ms / 400ms / 1s / 10s)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Foundational

## Summary

Align loading feedback to human perception timing (Nielsen & Doherty Threshold): `< 100ms` feels instant (show no spinner), `100ms–400ms` hold or show subtle inline state, `> 400ms` display layout-matched skeletons, and `> 5s` show determinate progress plus a Cancel control.

## Authoritative Standards & Reference

- **Standards**: NN/g Response Time Limits, Doherty Threshold
- **Reference**: https://www.nngroup.com/articles/response-times-3-important-limits/
- **Tags**: perceived-performance, response-times, skeletons, doherty-threshold

## Implementation Pattern

```ts
// Delay spinner appearance by 200ms so fast responses (<200ms) never flash a jarring loader
export function useDelayedLoading(loading: boolean, delayMs = 200): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!loading) { setVisible(false); return; }
    const id = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(id);
  }, [loading, delayMs]);
  return visible;
}
```

## Common Pitfalls to Avoid

- Flashing a full-screen spinner for 60ms on cached local fetches makes a fast app *feel* slower than showing nothing
- Showing an endless looping spinner for a 30-second export without progress percentage or cancel option

## Verification Checklist

- [ ] Delays spinners ~150–250ms to prevent flicker on fast responses
- [ ] Long operations (`> 5s`) provide progress updates and cancellation
