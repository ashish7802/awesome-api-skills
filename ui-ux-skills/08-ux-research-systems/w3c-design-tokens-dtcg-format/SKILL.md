---
name: w3c-design-tokens-dtcg-format
title: "W3C Design Tokens Community Group (DTCG) JSON Specification"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Tokens"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Design Tokens Format Module"]
tags: ["design-tokens", "dtcg", "json-schema", "multi-platform"]
---

# W3C Design Tokens Community Group (DTCG) JSON Specification

> **Domain**: UX Research & Systems / Design Tokens · **Difficulty**: Intermediate

## Summary

Author platform-agnostic design tokens using the W3C DTCG JSON schema (`$value`, `$type`, `$description`, `{alias.path}` references) so Figma, Web CSS, iOS SwiftUI, and Android Compose share one single source of truth.

## Authoritative Standards & Reference

- **Standards**: W3C Design Tokens Format Module
- **Reference**: https://tr.designtokens.org/format/
- **Tags**: design-tokens, dtcg, json-schema, multi-platform

## Implementation Pattern

```json
{
  "color": {
    "accent": {
      "primary": {
        "$type": "color",
        "$value": "{palette.sky.400}",
        "$description": "Primary interactive highlight on dark canvas"
      }
    }
  }
}
```

## Common Pitfalls to Avoid

- Mixing raw hex values and semantic aliases inconsistently across token files breaks automated theme switching
- Omitting `$type` forces token transformers to guess whether `16px` is a dimension, fontSize, or borderRadius

## Verification Checklist

- [ ] Every leaf token defines explicit `$type`, `$value`, and clear `$description`
- [ ] Semantic tokens reference primitive tokens via `{alias}` syntax rather than duplicating hex literals
