---
name: offline-reconnect-resilience-ux
title: "Offline Detection & Graceful Reconnection Banner"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["Navigator.onLine", "Offline-First UX"]
tags: ["offline", "network-status", "resilience", "retry"]
---

# Offline Detection & Graceful Reconnection Banner

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

Listen to `online`/`offline` events and failed fetches to show a calm non-blocking banner, pause background retries cleanly, and offer one-click retry on reconnect.

## Authoritative Standards & Reference

- **Standards**: Navigator.onLine, Offline-First UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
- **Tags**: offline, network-status, resilience, retry

## Implementation Pattern

```ts
useEffect(() => {
  const sync = () => setOffline(!navigator.onLine);
  window.addEventListener('online', sync);
  window.addEventListener('offline', sync);
  return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
}, []);
```

## Common Pitfalls to Avoid

- Trusting `navigator.onLine === true` as proof of server reachability (captive portals and local server outages still fail fetches)
- Wiping unsaved form text when the network momentarily drops on a train or tunnel

## Verification Checklist

- [ ] Preserves user drafts locally when offline
- [ ] Automatically clears offline notice and refreshes stale data upon reconnect
