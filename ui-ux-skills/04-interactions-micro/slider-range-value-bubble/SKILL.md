---
name: slider-range-value-bubble
title: "Range Slider with Live Numeric Readout & Direct Input"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Slider APG", "HTML Range Input"]
tags: ["slider", "range-input", "precision", "controls"]
---

# Range Slider with Live Numeric Readout & Direct Input

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

Pair `<input type="range">` sliders with a live `tabular-nums` value readout (and optional direct number box for precision values) so users never fight pixel-perfect thumb positioning.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Slider APG, HTML Range Input
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
- **Tags**: slider, range-input, precision, controls

## Implementation Pattern

```tsx
<div className="space-y-1.5">
  <div className="flex justify-between text-xs">
    <label htmlFor="temp-slider">Temperature</label>
    <output htmlFor="temp-slider" className="font-mono tabular-nums text-sky-400">{temp.toFixed(2)}</output>
  </div>
  <input id="temp-slider" type="range" min={0} max={2} step={0.05} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="w-full accent-sky-400" />
</div>
```

## Common Pitfalls to Avoid

- Forcing users to select an exact integer like `143` out of `0–1000` using a tiny 160px range slider without a numeric input
- Displaying value only in a hover tooltip that obscures under a finger on mobile

## Verification Checklist

- [ ] Uses native `<output htmlFor=...>` showing current value with units at all times
- [ ] Fine-grained ranges pair slider with direct numeric input
