---
name: inline-copyable-secret-field
title: "Revealable & Copyable API Key / Token Display"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Developer Interfaces"
difficulty: Foundational
version: "1.0.0"
standards: ["Developer Portal UX", "Security UX"]
tags: ["api-key", "secrets", "copy", "developer-ui"]
---

# Revealable & Copyable API Key / Token Display

> **Domain**: Modern Interfaces / Developer Interfaces · **Difficulty**: Foundational

## Summary

Mask sensitive keys by default with fixed-width bullets, explicit Show/Hide toggle, one-click Copy confirmation, and clear one-time-display warnings.

## Authoritative Standards & Reference

- **Standards**: Developer Portal UX, Security UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
- **Tags**: api-key, secrets, copy, developer-ui

## Implementation Pattern

```tsx
<div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#060a12] px-3 py-2 font-mono text-xs">
  <code className="flex-1 truncate text-slate-200">{revealed ? token : 'sk_live_••••••••••••••••8f2a'}</code>
  <button type="button" onClick={() => setRevealed((v) => !v)}>{revealed ? 'Hide' : 'Reveal'}</button>
  <button type="button" onClick={copyToken}>{copied ? 'Copied' : 'Copy'}</button>
</div>
```

## Common Pitfalls to Avoid

- Displaying full production secrets in plaintext by default risks shoulder-surfing during screen shares
- Truncating the token string visually AND accidentally copying the truncated ellipsis string instead of the full value

## Verification Checklist

- [ ] Shows only a short non-sensitive prefix/suffix while masked
- [ ] Copy always writes the full underlying value with clear confirmation feedback
