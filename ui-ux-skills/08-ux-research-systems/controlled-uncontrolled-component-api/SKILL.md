---
name: controlled-uncontrolled-component-api
title: "Dual Controlled & Uncontrolled Component State Ergonomics"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Component Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["React Component Design Best Practices"]
tags: ["controlled-state", "uncontrolled", "component-api", "hooks"]
---

# Dual Controlled & Uncontrolled Component State Ergonomics

> **Domain**: UX Research & Systems / Component Architecture · **Difficulty**: Intermediate

## Summary

Support both uncontrolled convenience (`defaultValue`) and full external control (`value` + `onChange`) via a reusable `useControllableState` hook so design-system inputs behave just like native HTML controls.

## Authoritative Standards & Reference

- **Standards**: React Component Design Best Practices
- **Reference**: https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components
- **Tags**: controlled-state, uncontrolled, component-api, hooks

## Implementation Pattern

```ts
export function useControllableState<T>(controlled: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? controlled : internal;
  const setValue = (next: T) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };
  return [value, setValue] as const;
}
```

## Common Pitfalls to Avoid

- Copying `props.value` into `useState(props.value)` once on mount ignores later external prop updates
- Switching a component from uncontrolled (`undefined`) to controlled (`"abc"`) mid-lifecycle triggers React warnings and subtle state bugs

## Verification Checklist

- [ ] Follows native `value` / `defaultValue` / `onValueChange` naming conventions consistently
- [ ] Never mirrors controlled props redundantly inside `useEffect`
