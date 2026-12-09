---
name: ux-microcopy-voice-tone-matrix
title: "Contextual UX Microcopy & Voice-vs-Tone Calibration"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Tone of Voice Dimensions", "Content Design Principles"]
tags: ["ux-writing", "microcopy", "voice-and-tone", "content-design"]
---

# Contextual UX Microcopy & Voice-vs-Tone Calibration

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Foundational

## Summary

Keep brand Voice constant (e.g., clear, expert, respectful) while adapting Tone to the user’s emotional state—warm on onboarding, brisk in power tools, calm and zero-blame during destructive warnings or outages.

## Authoritative Standards & Reference

- **Standards**: NN/g Tone of Voice Dimensions, Content Design Principles
- **Reference**: https://www.nngroup.com/articles/tone-of-voice-dimensions/
- **Tags**: ux-writing, microcopy, voice-and-tone, content-design

## Implementation Pattern

```markdown
### Tone Calibration Examples
- **Success**: "Saved. 141 skills validated with zero warnings."
- **Destructive Confirm**: "Delete API token `prod_live_8a`? Active requests using it will fail immediately."
- **Outage / Error**: "We couldn't save your changes because the connection dropped. Your draft is still here—try saving again."
```

## Common Pitfalls to Avoid

- Using cutesy jokes ("Oopsie! Gremlins ate your billing invoice!") when users experience payment errors or data loss destroys trust
- Writing robotic HTTP jargon ("Error 422 Unprocessable Entity") instead of plain human guidance

## Verification Checklist

- [ ] Drops playful humor completely inside error, billing, security, and deletion flows
- [ ] Uses active voice, second-person clarity, and zero blame
