---
name: graceful-empty-clipboard-paste
title: "Clear Paste & Drop Validation Feedback"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX", "Error Recovery"]
tags: ["paste-validation", "json-editor", "file-validation", "feedback"]
---

# Clear Paste & Drop Validation Feedback

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Validate pasted tokens, JSON schemas, or dropped files immediately and explain exact format expectations inline when invalid content is supplied.

## Authoritative Standards & Reference

- **Standards**: Form UX, Error Recovery
- **Reference**: https://www.nngroup.com/articles/error-message-guidelines/
- **Tags**: paste-validation, json-editor, file-validation, feedback

## Implementation Pattern

```ts
export function validateDroppedFile(file: File, maxBytes: number, allowedExts: string[]): string | null {
  const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!allowedExts.includes(ext)) return `Unsupported file type "${ext}". Allowed: ${allowedExts.join(', ')}`;
  if (file.size > maxBytes) return `File exceeds ${Math.round(maxBytes / 1048576)} MB limit.`;
  return null;
}
```

## Common Pitfalls to Avoid

- Silently ignoring a dropped unsupported `.exe` or oversized `.mov` file leaves users thinking drag-and-drop is broken
- Showing raw byte counts like `15728640 bytes` instead of human-readable `15.0 MB`

## Verification Checklist

- [ ] Rejects invalid files immediately with human-readable sizes and allowed extensions
- [ ] Valid files in a mixed batch still proceed while only rejected files flag inline errors
