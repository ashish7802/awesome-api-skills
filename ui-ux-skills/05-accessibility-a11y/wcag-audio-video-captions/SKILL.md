---
name: wcag-audio-video-captions
title: "Accessible Media Players (Captions, Transcripts & Audio Controls)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Media & Graphics"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.2.2 Captions", "WCAG 2.2 SC 1.4.2 Audio Control"]
tags: ["captions", "webvtt", "video", "transcripts"]
---

# Accessible Media Players (Captions, Transcripts & Audio Controls)

> **Domain**: Accessibility (a11y) / Media & Graphics · **Difficulty**: Foundational

## Summary

Attach WebVTT `<track kind="captions">` to every video with speech, provide text transcripts for audio, and never auto-play audio unmuted.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.2.2 Captions, WCAG 2.2 SC 1.4.2 Audio Control
- **Reference**: https://www.w3.org/WAI/media/av/captions/
- **Tags**: captions, webvtt, video, transcripts

## Implementation Pattern

```html
<video controls preload="metadata" poster="/demo-poster.webp">
  <source src="/demo.mp4" type="video/mp4" />
  <track kind="captions" src="/demo.en.vtt" srclang="en" label="English" default />
</video>
```

## Common Pitfalls to Avoid

- Auto-playing video with sound drowns out screen reader speech immediately on page load
- Using silent animated demo videos without a brief text summary or pause button

## Verification Checklist

- [ ] Spoken media includes accurate WebVTT captions and accessible transcript
- [ ] Auto-playing decorative loops are muted, paused under reduced motion, and expose a Pause button
