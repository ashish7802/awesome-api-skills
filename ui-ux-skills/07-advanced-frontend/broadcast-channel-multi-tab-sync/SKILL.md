---
name: broadcast-channel-multi-tab-sync
title: "Real-Time Multi-Tab UI State Sync with `BroadcastChannel`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard — BroadcastChannel"]
tags: ["BroadcastChannel", "multi-tab", "state-sync", "web-api"]
---

# Real-Time Multi-Tab UI State Sync with `BroadcastChannel`

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Intermediate

## Summary

Synchronize theme toggles, sign-out events, and saved favorites instantaneously across all open browser tabs of the same origin using the lightweight native `BroadcastChannel` API.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — BroadcastChannel
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API
- **Tags**: BroadcastChannel, multi-tab, state-sync, web-api

## Implementation Pattern

```ts
const channel = new BroadcastChannel('app-ui-sync');
channel.onmessage = (event) => {
  if (event.data?.type === 'THEME_CHANGE') applyTheme(event.data.theme);
};
export function broadcastTheme(theme: 'dark' | 'light') {
  channel.postMessage({ type: 'THEME_CHANGE', theme });
}
```

## Common Pitfalls to Avoid

- Re-broadcasting inside `onmessage` creates an infinite message ping-pong storm between open tabs
- Forgetting `channel.close()` on unmount leaks open message ports

## Verification Checklist

- [ ] Never re-emits messages received from `BroadcastChannel` back onto the channel
- [ ] Validates message payload shape before updating local React state
