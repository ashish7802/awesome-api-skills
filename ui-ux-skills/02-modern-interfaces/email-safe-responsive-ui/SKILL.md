---
name: email-safe-responsive-ui
title: "Transactional Email Responsive UI Architecture"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Document & Export UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["Email Client Rendering Standards"]
tags: ["email-ui", "transactional", "responsive", "bulletproof-buttons"]
---

# Transactional Email Responsive UI Architecture

> **Domain**: Modern Interfaces / Document & Export UI · **Difficulty**: Intermediate

## Summary

Design high-deliverability transactional emails (receipts, OTPs, alerts) using single-column <=600px max width, bulletproof CTA buttons, system fonts, and dark-mode contrast guards.

## Authoritative Standards & Reference

- **Standards**: Email Client Rendering Standards
- **Reference**: https://www.caniemail.com/
- **Tags**: email-ui, transactional, responsive, bulletproof-buttons

## Implementation Pattern

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;font-family:-apple-system,Segoe UI,Roboto,sans-serif;">
  <tr><td style="padding:24px;">
    <a href="https://example.com/verify" style="display:inline-block;background:#0284c7;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">Verify Email</a>
  </td></tr>
</table>
```

## Common Pitfalls to Avoid

- Relying on CSS Grid or Flexbox in HTML emails breaks layout completely in Outlook desktop clients
- Sending transparent dark logos without a light container makes them vanish in Apple Mail/Gmail dark mode

## Verification Checklist

- [ ] Includes plain-text fallback URL beneath primary CTA button
- [ ] Tested across light and dark email client color inversions
