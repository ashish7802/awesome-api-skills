---
name: destructive-confirmation-dialog
title: "Friction-Scaled Destructive Confirmation Dialog"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Confirmation Dialogs", "WAI-ARIA Alertdialog"]
tags: ["confirmation", "destructive", "alertdialog", "safety"]
---

# Friction-Scaled Destructive Confirmation Dialog

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Foundational

## Summary

Scale confirmation friction to blast radius: Undo toast for soft deletes, explicit named button ("Delete API Key") for hard deletes, and typed resource name for irreversible workspace wipes.

## Authoritative Standards & Reference

- **Standards**: NN/g Confirmation Dialogs, WAI-ARIA Alertdialog
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/
- **Tags**: confirmation, destructive, alertdialog, safety

## Implementation Pattern

```tsx
<div role="alertdialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-desc">
  <h2 id="del-title">Delete production API key?</h2>
  <p id="del-desc">Services using key <code className="font-mono">pk_live_...89a</code> will immediately receive 401 errors.</p>
  <div className="flex justify-end gap-2 mt-5">
    <button type="button" onClick={onCancel}>Cancel</button>
    <button type="button" onClick={onConfirm} className="bg-rose-600 text-white px-4 py-2 rounded-lg">Delete API Key</button>
  </div>
</div>
```

## Common Pitfalls to Avoid

- Labeling dialog buttons "OK" / "Cancel" or "Yes" / "No" forces users to re-read the prompt carefully
- Auto-focusing the red "Delete" button so an accidental Enter press destroys data

## Verification Checklist

- [ ] Initial focus lands on Cancel (safe default) or the confirmation text input
- [ ] Confirm CTA names the exact destructive verb and target ("Delete API Key")
