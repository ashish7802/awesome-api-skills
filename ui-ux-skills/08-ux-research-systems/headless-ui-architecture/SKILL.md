---
name: headless-ui-architecture
title: "Headless UI Behavioral Primitives Separation"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Component Architecture"
difficulty: Advanced
version: "1.0.0"
standards: ["WAI-ARIA APG", "Headless Component Pattern"]
tags: ["headless-ui", "aria-primitives", "design-systems", "separation-of-concerns"]
---

# Headless UI Behavioral Primitives Separation

> **Domain**: UX Research & Systems / Component Architecture · **Difficulty**: Advanced

## Summary

Decouple complex WAI-ARIA state machines, keyboard navigation, focus trapping, and pointer dismissal (headless hooks/primitives) from visual presentation so teams can restyle products freely without re-implementing accessibility.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG, Headless Component Pattern
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/
- **Tags**: headless-ui, aria-primitives, design-systems, separation-of-concerns

## Implementation Pattern

```ts
export function useDisclosure(initial = false) {
  const [open, setOpen] = useState(initial);
  const id = useId();
  return {
    open,
    toggle: () => setOpen((v) => !v),
    close: () => setOpen(false),
    triggerProps: { 'aria-expanded': open, 'aria-controls': id },
    panelProps: { id, hidden: !open }
  };
}
```

## Common Pitfalls to Avoid

- Coupling Tailwind classes tightly inside complex combobox/listbox logic forces teams to fork accessibility code every time brand styling changes
- Exposing headless hooks that do not merge user `onClick`/`onKeyDown` handlers silently breaks consumer callbacks

## Verification Checklist

- [ ] Behavioral hooks compose consumer event handlers rather than overwriting them
- [ ] Keyboard and ARIA contracts are unit-tested independently of CSS styling
