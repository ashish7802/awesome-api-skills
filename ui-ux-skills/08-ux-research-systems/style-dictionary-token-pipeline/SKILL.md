---
name: style-dictionary-token-pipeline
title: "Automated Multi-Platform Token Builds with Style Dictionary"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Tokens"
difficulty: Advanced
version: "1.0.0"
standards: ["Style Dictionary v4", "W3C DTCG"]
tags: ["style-dictionary", "ci-pipeline", "design-tokens", "automation"]
---

# Automated Multi-Platform Token Builds with Style Dictionary

> **Domain**: UX Research & Systems / Design Tokens · **Difficulty**: Advanced

## Summary

Compile W3C token JSON into CSS custom properties, TypeScript constants, Tailwind `@theme` variables, and mobile token files automatically in CI so design edits never drift from production code.

## Authoritative Standards & Reference

- **Standards**: Style Dictionary v4, W3C DTCG
- **Reference**: https://styledictionary.com/
- **Tags**: style-dictionary, ci-pipeline, design-tokens, automation

## Implementation Pattern

```js
export default {
  source: ['tokens/**/*.tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/generated/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }]
    }
  }
};
```

## Common Pitfalls to Avoid

- Setting `outputReferences: false` flattens semantic CSS variable chains into static hex literals, breaking runtime dark-mode overrides
- Hand-editing generated CSS files instead of the source token JSON gets wiped out on the next build

## Verification Checklist

- [ ] Enables `outputReferences: true` so runtime CSS custom property inheritance stays intact
- [ ] CI checks that generated token outputs match committed source tokens
