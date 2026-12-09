---
name: inclusive-form-names-addresses-dates
title: "Globally Inclusive Name, Address & Date Form Patterns"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Ethical & Inclusive UX"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Internationalization — Personal Names", "GOV.UK Design System Forms"]
tags: ["inclusive-forms", "names", "dates", "i18n"]
---

# Globally Inclusive Name, Address & Date Form Patterns

> **Domain**: UX Research & Systems / Ethical & Inclusive UX · **Difficulty**: Foundational

## Summary

Support global real-world identities cleanly by accepting single-field Full Name (handling mononyms, hyphens, apostrophes, accents, and non-Latin characters), flexible postal codes, and unambiguous month names (`08 Dec 2026` over ambiguous `08/12/2026`).

## Authoritative Standards & Reference

- **Standards**: W3C Internationalization — Personal Names, GOV.UK Design System Forms
- **Reference**: https://design-system.service.gov.uk/patterns/names/
- **Tags**: inclusive-forms, names, dates, i18n

## Implementation Pattern

```html
<label for="full-name">Full name</label>
<input id="full-name" name="name" type="text" autocomplete="name" spellcheck="false" />
```

## Common Pitfalls to Avoid

- Rejecting apostrophes (`O'Connor`), hyphens, accents (`José`), 2-letter surnames (`Li`), or single names with rigid `[A-Za-z]+` regexes locks real people out of your product
- Displaying `04/05/2026` without month text confuses US (`MM/DD`) and international (`DD/MM`) readers

## Verification Checklist

- [ ] Never blocks valid Unicode letters, spaces, hyphens, or apostrophes in name fields
- [ ] Formats displayed dates unambiguously using locale-aware month names (`Intl.DateTimeFormat`)
