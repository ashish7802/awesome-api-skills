---
name: exit-animations-unmount-lifecycle
title: "Clean Exit Animations Before DOM Unmount"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["React / CSS Transitions"]
tags: ["exit-animation", "unmount", "animate-presence", "lifecycle"]
---

# Clean Exit Animations Before DOM Unmount

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Keep departing toasts, modals, and list rows mounted until their brief exit transition finishes (via `onAnimationEnd`, `@starting-style`, or `AnimatePresence`) without blocking re-entry.

## Authoritative Standards & Reference

- **Standards**: React / CSS Transitions
- **Reference**: https://motion.dev/docs/react-animate-presence
- **Tags**: exit-animation, unmount, animate-presence, lifecycle

## Implementation Pattern

```tsx
// Keep exiting item in DOM until animationend, with a safety timeout fallback
function useDelayedUnmount(open: boolean, delayMs = 160) {
  const [rendered, setRendered] = useState(open);
  useEffect(() => {
    if (open) { setRendered(true); return; }
    const id = setTimeout(() => setRendered(false), delayMs);
    return () => clearTimeout(id);
  }, [open, delayMs]);
  return rendered;
}
```

## Common Pitfalls to Avoid

- Relying purely on `onTransitionEnd` without a timeout fallback leaves elements stuck forever when `prefers-reduced-motion` disables transitions
- Leaving pointer events enabled on a fading-out modal blocks clicks on underlying UI during exit

## Verification Checklist

- [ ] Exiting overlays immediately apply `pointer-events: none` and `inert`
- [ ] Safety timeout matches or skips cleanly when reduced motion is enabled
