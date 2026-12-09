---
name: destructive-undo-timer-pause
title: "Hover & Focus-Pausing Undo Toast Timer"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.2.1 Timing Adjustable"]
tags: ["undo-toast", "timer-pause", "wcag-2-2-1", "safety"]
---

# Hover & Focus-Pausing Undo Toast Timer

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

Give users at least 5–7 seconds to click Undo on soft deletions and pause the countdown timer whenever the pointer hovers or keyboard focus enters the toast.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.2.1 Timing Adjustable
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
- **Tags**: undo-toast, timer-pause, wcag-2-2-1, safety

## Implementation Pattern

```ts
// Track remaining ms so hovering pauses and mouseleave resumes cleanly
export class PausableTimer {
  private remaining: number;
  private startedAt = 0;
  private id?: ReturnType<typeof setTimeout>;
  constructor(private cb: () => void, ms: number) { this.remaining = ms; this.resume(); }
  pause() { clearTimeout(this.id); this.remaining -= Date.now() - this.startedAt; }
  resume() { this.startedAt = Date.now(); this.id = setTimeout(this.cb, Math.max(0, this.remaining)); }
  clear() { clearTimeout(this.id); }
}
```

## Common Pitfalls to Avoid

- Vanishing an Undo button after 2 seconds while the user’s cursor is moving toward it causes permanent data loss
- Forgetting `onFocus` / `onBlur` pause leaves keyboard users racing against a clock

## Verification Checklist

- [ ] Pauses on both `onMouseEnter`/`onFocus` and resumes cleanly on `onMouseLeave`/`onBlur`
- [ ] Commits final server delete only after timeout expires or user dismisses
