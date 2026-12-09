---
name: screen-reader-testing-matrix
title: "Screen Reader Smoke Testing (VoiceOver, NVDA, TalkBack)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessibility Testing"
difficulty: Intermediate
version: "1.0.0"
standards: ["WebAIM Screen Reader Standards"]
tags: ["voiceover", "nvda", "talkback", "screen-reader-testing"]
---

# Screen Reader Smoke Testing (VoiceOver, NVDA, TalkBack)

> **Domain**: Accessibility (a11y) / Accessibility Testing · **Difficulty**: Intermediate

## Summary

Verify real assistive-technology output using macOS VoiceOver + Safari, Windows NVDA + Firefox/Chrome, and mobile VoiceOver/TalkBack to catch awkward announcements.

## Authoritative Standards & Reference

- **Standards**: WebAIM Screen Reader Standards
- **Reference**: https://webaim.org/articles/screenreader_testing/
- **Tags**: voiceover, nvda, talkback, screen-reader-testing

## Implementation Pattern

```md
- macOS VoiceOver (Cmd+F5): Open Rotor (Ctrl+Option+U) to inspect Landmarks, Headings, and Links.
- Windows NVDA: Browse Mode (H for headings, D for landmarks, K for links) + Forms Mode verification.
```

## Common Pitfalls to Avoid

- Testing VoiceOver exclusively in Chrome instead of Safari (its primary supported pair) can report misleading behavior
- Checking raw ARIA attributes visually without listening to how concatenated labels actually sound aloud

## Verification Checklist

- [ ] Headings rotor presents a clean, non-redundant document outline
- [ ] Icon buttons, modals, live notifications, and form errors announce clearly and concisely
