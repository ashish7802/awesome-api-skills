---
name: drag-file-window-overlay
title: "Full-Window File Drop Overlay Feedback"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Drag and Drop API"]
tags: ["drag-enter", "file-drop", "counter", "flicker-fix"]
---

# Full-Window File Drop Overlay Feedback

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Intermediate

## Summary

Track balanced `dragenter`/`dragleave` depth counters across the window so dragging a file anywhere over the workspace displays a crisp drop target without flickering over child elements.

## Authoritative Standards & Reference

- **Standards**: HTML Drag and Drop API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
- **Tags**: drag-enter, file-drop, counter, flicker-fix

## Implementation Pattern

```ts
let dragDepth = 0;
window.addEventListener('dragenter', (e) => {
  if (!e.dataTransfer?.types.includes('Files')) return;
  dragDepth += 1;
  setOverlayVisible(true);
});
window.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) setOverlayVisible(false);
});
window.addEventListener('drop', () => { dragDepth = 0; setOverlayVisible(false); });
```

## Common Pitfalls to Avoid

- Toggling a boolean directly on `dragenter`/`dragleave` causes violent flickering every time the pointer crosses child element borders
- Activating the file upload overlay when the user merely drags highlighted text inside the page—check `types.includes("Files")`

## Verification Checklist

- [ ] Uses an integer `dragDepth` counter and resets to `0` on `drop`
- [ ] Checks `e.dataTransfer?.types.includes("Files")` before showing drop overlay
