---
name: rive-interactive-state-machines
title: "Rive Interactive State Machine Integration"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "SVG & Vector Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["Rive Runtime"]
tags: ["rive", "state-machine", "interactive-vector", "canvas"]
---

# Rive Interactive State Machine Integration

> **Domain**: Animations & Motion / SVG & Vector Motion · **Difficulty**: Advanced

## Summary

Drive lightweight binary `.riv` state machines directly from UI state inputs (hover, loading, success, error) instead of chaining disjointed video or GIF clips.

## Authoritative Standards & Reference

- **Standards**: Rive Runtime
- **Reference**: https://rive.app/docs/runtimes/web/web-js
- **Tags**: rive, state-machine, interactive-vector, canvas

## Implementation Pattern

```ts
// Drive state machine inputs directly from application state without rebuilding timelines
export function syncRiveStatus(inputs: Record<string, { value: boolean }>, state: 'idle' | 'loading' | 'success') {
  if (inputs.isLoading) inputs.isLoading.value = state === 'loading';
  if (inputs.isSuccess) inputs.isSuccess.value = state === 'success';
}
```

## Common Pitfalls to Avoid

- Rendering a Rive canvas without calling `resizeDrawingSurfaceToCanvas()` produces blurry vector edges on Retina displays
- Not cleaning up `.cleanup()` on React unmount leaks WebGL/Canvas contexts

## Verification Checklist

- [ ] Resizes canvas buffer for `devicePixelRatio` and calls cleanup on unmount
- [ ] Provides a clear `aria-label` or hides purely decorative canvases with `aria-hidden="true"`
