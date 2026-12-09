---
name: non-blocking-inline-save-feedback
title: "Non-Blocking Inline Save Feedback for Settings Toggles"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3", "Calm UI"]
tags: ["settings", "toggles", "inline-feedback", "calm-ui"]
---

# Non-Blocking Inline Save Feedback for Settings Toggles

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Foundational

## Summary

Confirm instant preference toggles (dark mode, email alerts, density) right beside the control or via a subtle status indicator without popping modal alerts.

## Authoritative Standards & Reference

- **Standards**: Material Design 3, Calm UI
- **Reference**: https://www.nngroup.com/articles/toggle-switch-guidelines/
- **Tags**: settings, toggles, inline-feedback, calm-ui

## Implementation Pattern

```tsx
<div className="flex items-center justify-between py-3">
  <div>
    <label htmlFor="digest-toggle" className="text-sm font-medium text-white">Weekly digest</label>
    <p className="text-xs text-slate-400">Summary of validated skill updates every Monday.</p>
  </div>
  <div className="flex items-center gap-2">
    {saved && <span className="text-xs text-emerald-400 font-mono">Saved</span>}
    <button id="digest-toggle" role="switch" aria-checked={enabled} onClick={toggle} />
  </div>
</div>
```

## Common Pitfalls to Avoid

- Using `window.alert("Saved!")` interrupts user flow and breaks embedded iframe environments
- Failing to show any confirmation on network-backed switches leaves users wondering whether the toggle persisted

## Verification Checklist

- [ ] Never uses `window.alert` or `window.confirm`
- [ ] Rolls back toggle state and displays inline error if persistence fails
