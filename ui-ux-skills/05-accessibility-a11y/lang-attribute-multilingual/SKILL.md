---
name: lang-attribute-multilingual
title: "Document & Inline Language Declarations (`lang` Attribute)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.1.1", "WCAG 2.2 SC 3.1.2"]
tags: ["lang", "i18n", "pronunciation", "screen-readers"]
---

# Document & Inline Language Declarations (`lang` Attribute)

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Foundational

## Summary

Declare `<html lang="en">` on the document root and tag foreign-language phrases inline with `lang="fr"`/`lang="ja"` so screen readers switch pronunciation engines accurately.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.1.1, WCAG 2.2 SC 3.1.2
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html
- **Tags**: lang, i18n, pronunciation, screen-readers

## Implementation Pattern

```html
<!doctype html>
<html lang="en">
  <body>
    <p>Follow the Gestalt Law of <span lang="de">Prägnanz</span> for visual simplicity.</p>
  </body>
</html>
```

## Common Pitfalls to Avoid

- Omitting `<html lang="...">` causes screen readers to read English pages using the user’s non-English OS default voice
- Leaving invalid language codes instead of standard BCP 47 tags (`en`, `es`, `zh-Hans`)

## Verification Checklist

- [ ] Root `<html>` carries a valid BCP 47 `lang` attribute
- [ ] Language switchers update `document.documentElement.lang` dynamically
