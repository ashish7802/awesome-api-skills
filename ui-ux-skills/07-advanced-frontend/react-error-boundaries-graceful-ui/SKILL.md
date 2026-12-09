---
name: react-error-boundaries-graceful-ui
title: "Isolated Widget Recovery with React Error Boundaries"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "React Concurrent UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["React Error Handling Patterns"]
tags: ["error-boundary", "resilience", "react", "fallback-ui"]
---

# Isolated Widget Recovery with React Error Boundaries

> **Domain**: Advanced Frontend / React Concurrent UI · **Difficulty**: Intermediate

## Summary

Wrap independent dashboard panels (charts, code playgrounds, interactive graphs) in scoped Error Boundaries with a local "Try again" reset button so a single data anomaly never white-screens the whole app.

## Authoritative Standards & Reference

- **Standards**: React Error Handling Patterns
- **Reference**: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
- **Tags**: error-boundary, resilience, react, fallback-ui

## Implementation Pattern

```tsx
export class PanelErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <button type="button" onClick={() => this.setState({ hasError: false })}>Panel failed to render — Retry</button>;
    }
    return this.props.children;
  }
}
```

## Common Pitfalls to Avoid

- Placing only one global Error Boundary at `<App>` still wipes out navigation and unsaved form state on minor widget crashes
- Expecting Error Boundaries to catch async `fetch()` rejections or event-handler throws (those require local `try/catch`)

## Verification Checklist

- [ ] High-complexity panels (graphs, editors, third-party embeds) have isolated boundaries
- [ ] Fallback UI offers an explicit recovery action without requiring a full browser reload
