---
name: css-counter-style-lists
title: "Accessible Custom List Markers with `@counter-style` & `::marker`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Counter Styles Level 3"]
tags: ["counter-style", "marker", "ordered-lists", "typography"]
---

# Accessible Custom List Markers with `@counter-style` & `::marker`

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Intermediate

## Summary

Customize ordered step lists and documentation callouts using native `@counter-style` and `::marker` with `speak-as` semantics rather than stripping `<ol>` roles or injecting fake unannounced spans.

## Authoritative Standards & Reference

- **Standards**: CSS Counter Styles Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@counter-style
- **Tags**: counter-style, marker, ordered-lists, typography

## Implementation Pattern

```css
@counter-style padded-step {
  system: extends decimal-leading-zero;
  suffix: " — ";
}
ol.step-list { list-style: padded-step; }
ol.step-list li::marker { color: #38bdf8; font-weight: 700; font-variant-numeric: tabular-nums; }
```

## Common Pitfalls to Avoid

- Setting `list-style: none` in Safari removes the implicit `list` role from VoiceOver unless `role="list"` is explicitly restored
- Using decorative emojis inside `::marker` without `speak-as` forces screen readers to read verbose emoji descriptions before every bullet

## Verification Checklist

- [ ] Preserves native `<ol>`/`<ul>` semantics and tabular-nums alignment on markers
- [ ] Defines explicit `speak-as` or `alt` when using symbolic custom counters
