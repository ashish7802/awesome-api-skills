---
name: safe-dom-escaping-no-xss
title: "XSS-Proof Dynamic Rendering & HTML Escaping Discipline"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Security"
difficulty: Foundational
version: "1.0.0"
standards: ["OWASP XSS Prevention Cheat Sheet"]
tags: ["xss", "security", "escaping", "textContent"]
---

# XSS-Proof Dynamic Rendering & HTML Escaping Discipline

> **Domain**: Advanced Frontend / Frontend Security · **Difficulty**: Foundational

## Summary

Always prefer declarative React JSX text bindings and `textContent` over `innerHTML` or `dangerouslySetInnerHTML`, and escape `&`, `<`, `>`, `"`, and `'` strictly whenever generating raw HTML strings.

## Authoritative Standards & Reference

- **Standards**: OWASP XSS Prevention Cheat Sheet
- **Reference**: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- **Tags**: xss, security, escaping, textContent

## Implementation Pattern

```ts
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
```

## Common Pitfalls to Avoid

- Interpolating unescaped catalog metadata or user search queries into template literals assigned to `element.innerHTML` creates immediate XSS vulnerabilities
- Allowing arbitrary user-supplied URLs into `<a href={url}>` without validating `https://` or `http://` permits `javascript:` script execution

## Verification Checklist

- [ ] Zero unescaped `innerHTML` or `dangerouslySetInnerHTML` bindings in application code
- [ ] Validates external link protocols (`https:` / `http:`) before rendering user-supplied URLs
