---
name: error-boundary-recovery-ui
title: "Graceful React Error Boundary Fallback & Recovery Action"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["React Error Boundaries", "Resilient UI"]
tags: ["error-boundary", "recovery", "resilience", "react"]
---

# Graceful React Error Boundary Fallback & Recovery Action

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

Isolate widget or route crashes inside granular Error Boundaries that preserve top-level navigation and offer a clean "Retry View" reset action.

## Authoritative Standards & Reference

- **Standards**: React Error Boundaries, Resilient UI
- **Reference**: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
- **Tags**: error-boundary, recovery, resilience, react

## Implementation Pattern

```tsx
export class PanelErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <div role="alert" className="p-6 rounded-xl border border-rose-500/30"><p>This panel encountered an error.</p><button type="button" onClick={() => this.setState({ hasError: false })}>Retry</button></div>;
    }
    return this.props.children;
  }
}
```

## Common Pitfalls to Avoid

- Letting one malformed chart payload white-screen the entire application including the navigation bar
- Showing a broken Retry button that does not actually reset component error state

## Verification Checklist

- [ ] Navbar remains functional even if an inner panel fails
- [ ] Fallback UI provides a genuine recovery button and plain-language explanation
