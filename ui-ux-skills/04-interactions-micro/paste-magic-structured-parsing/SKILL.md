---
name: paste-magic-structured-parsing
title: "Smart Paste Parsing (Env Vars, Comma Tags, URLs)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Clipboard API", "Developer Tool UX"]
tags: ["smart-paste", "env-vars", "emails", "productivity"]
---

# Smart Paste Parsing (Env Vars, Comma Tags, URLs)

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Intermediate

## Summary

Detect structured paste payloads (e.g., `.env` `KEY=VALUE` lines or comma-separated emails) and distribute them cleanly into individual fields automatically.

## Authoritative Standards & Reference

- **Standards**: Clipboard API, Developer Tool UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Element/paste_event
- **Tags**: smart-paste, env-vars, emails, productivity

## Implementation Pattern

```ts
export function parseEnvBlock(text: string): Array<{ key: string; value: string }> {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => {
      const idx = line.indexOf('=');
      return { key: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim().replace(/^["']|["']$/g, '') };
    });
}
```

## Common Pitfalls to Avoid

- Splitting on `=` with `.split("=")` corrupts base64 secrets containing `=` padding—always split on `indexOf("=")`
- Silently dropping lines without showing how many variables were parsed

## Verification Checklist

- [ ] Preserves `=` inside values and strips surrounding quotes safely
- [ ] Confirms parsed item count immediately in UI feedback
