---
name: file-dropzone-upload-queue
title: "Drag-and-Drop File Upload Zone with Progress Queue"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML File API", "Drag and Drop API"]
tags: ["file-upload", "dropzone", "drag-and-drop", "progress"]
---

# Drag-and-Drop File Upload Zone with Progress Queue

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Combine a keyboard-accessible native file input with drag-over highlight state, client-side MIME/size validation, and per-file cancelable progress bars.

## Authoritative Standards & Reference

- **Standards**: HTML File API, Drag and Drop API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop
- **Tags**: file-upload, dropzone, drag-and-drop, progress

## Implementation Pattern

```tsx
<label
  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
  onDragLeave={() => setDragging(false)}
  onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
  className={`block cursor-pointer rounded-xl border-2 border-dashed p-8 text-center ${dragging ? 'border-sky-400 bg-sky-500/10' : 'border-slate-700'}`}
>
  <input type="file" multiple accept=".pdf,.png,.jpg" className="sr-only" onChange={(e) => handleFiles(e.target.files)} />
  <span>Drop files here or click to browse (max 10 MB)</span>
</label>
```

## Common Pitfalls to Avoid

- Hiding `<input type="file">` with `display: none` removes keyboard focusability—use `.sr-only` with `:focus-within` ring on the label
- Skipping client-side file size checks wastes user bandwidth before server rejection

## Verification Checklist

- [ ] Dropzone clearly communicates allowed extensions and max file size before upload
- [ ] Each queued file shows progress, status, and a Remove/Cancel button
