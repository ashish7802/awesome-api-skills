---
name: progressive-form-conditional-fields
title: "Conditional Form Fields Without State Loss"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["GOV.UK Conditional Reveal", "Form UX"]
tags: ["conditional-fields", "forms", "progressive-disclosure"]
---

# Conditional Form Fields Without State Loss

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

Reveal dependent fields cleanly inline directly beneath their controlling radio/checkbox while preserving draft values if the user briefly toggles back and forth.

## Authoritative Standards & Reference

- **Standards**: GOV.UK Conditional Reveal, Form UX
- **Reference**: https://design-system.service.gov.uk/components/radios/#conditionally-revealing-a-related-question
- **Tags**: conditional-fields, forms, progressive-disclosure

## Implementation Pattern

```tsx
<fieldset className="space-y-2">
  <legend className="text-sm font-semibold text-white">Authentication mode</legend>
  <label className="flex items-center gap-2"><input type="radio" checked={mode === 'oauth'} onChange={() => setMode('oauth')} /> OAuth 2.0</label>
  {mode === 'oauth' && (
    <div className="ml-6 border-l-2 border-sky-500/40 pl-4 pt-1">
      <label className="block text-xs">Redirect URI <input type="url" value={redirectUri} onChange={(e) => setRedirectUri(e.target.value)} /></label>
    </div>
  )}
</fieldset>
```

## Common Pitfalls to Avoid

- Clearing the hidden field’s typed text the instant the user accidentally clicks the other radio option
- Submitting stale values from hidden conditional fields—strip inactive branch values only at submit serialization time

## Verification Checklist

- [ ] Visually indents conditional fields under the controlling option with a clear left rail
- [ ] Strips inactive conditional fields cleanly during payload serialization
