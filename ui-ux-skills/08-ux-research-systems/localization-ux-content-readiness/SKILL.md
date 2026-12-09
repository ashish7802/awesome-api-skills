---
name: localization-ux-content-readiness
title: "Localization-Ready UX Copy & Plurals (`ICU MessageFormat` Discipline)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Intermediate
version: "1.0.0"
standards: ["Unicode CLDR Plural Rules", "W3C Internationalization Best Practices"]
tags: ["l10n", "i18n", "plurals", "content-design"]
---

# Localization-Ready UX Copy & Plurals (`ICU MessageFormat` Discipline)

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Intermediate

## Summary

Never concatenate translated sentence fragments or hardcode English `count === 1 ? "" : "s"` plural logic—structure UX copy as complete self-contained strings supporting variable word order, gender/plural rules, and 35% German/French text expansion.

## Authoritative Standards & Reference

- **Standards**: Unicode CLDR Plural Rules, W3C Internationalization Best Practices
- **Reference**: https://www.w3.org/International/questions/qa-personal-names
- **Tags**: l10n, i18n, plurals, content-design

## Implementation Pattern

```ts
// Uses Intl.PluralRules cleanly across locales rather than hardcoded English + "s"
const pr = new Intl.PluralRules('en-US');
export function formatSkillCount(count: number): string {
  const forms: Record<string, string> = { one: `${count} skill`, other: `${count} skills` };
  return forms[pr.select(count)] ?? forms.other;
}
```

## Common Pitfalls to Avoid

- Building strings via `"Showing " + count + " of " + total + " results"` breaks languages like Japanese or German where verb and noun positions invert
- Assuming fixed 80px pill widths fit translated words (English `"Edit"` is 4 chars; German `"Bearbeiten"` is 10 chars)

## Verification Checklist

- [ ] Zero concatenated mid-sentence strings in UI copy
- [ ] Buttons and navigation tabs accommodate +35% horizontal text expansion cleanly
