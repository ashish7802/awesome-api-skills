---
name: doherty-threshold-latency
title: "Doherty Threshold (<400ms Perceived Responsiveness)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX", "Core Web Vitals INP"]
tags: ["doherty-threshold", "latency", "perceived-performance", "feedback"]
---

# Doherty Threshold (<400ms Perceived Responsiveness)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Keep interaction feedback under 400ms using optimistic updates, instant pressed states, and skeleton placeholders for slower I/O.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, Core Web Vitals INP
- **Reference**: https://lawsofux.com/doherty-threshold/
- **Tags**: doherty-threshold, latency, perceived-performance, feedback

## Implementation Pattern

```tsx
// Show immediate visual acknowledgement within <100ms; only render a spinner if latency exceeds 300ms
const [showSpinner, setShowSpinner] = useState(false);
useEffect(() => {
  if (!isLoading) return setShowSpinner(false);
  const id = setTimeout(() => setShowSpinner(true), 300);
  return () => clearTimeout(id);
}, [isLoading]);
```

## Common Pitfalls to Avoid

- Flashing loading spinners on sub-100ms responses makes fast apps feel jittery and slow
- Blocking UI feedback until a 2-second server roundtrip finishes makes clicks feel broken

## Verification Checklist

- [ ] Interactive controls provide immediate visual acknowledgment (<100ms)
- [ ] Operations exceeding 400ms display deterministic progress or content-shaped skeletons
