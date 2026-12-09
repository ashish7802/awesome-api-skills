---
name: inline-expandable-table-row
title: "Expandable Detail Table Rows (Master-Detail in Table)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Tables", "WAI-ARIA"]
tags: ["expandable-rows", "tables", "drilldown", "data-display"]
---

# Expandable Detail Table Rows (Master-Detail in Table)

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Intermediate

## Summary

Reveal secondary metadata, stack traces, or line items directly beneath a table row via an explicit chevron `<button aria-expanded>` without navigating away.

## Authoritative Standards & Reference

- **Standards**: HTML Tables, WAI-ARIA
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tr
- **Tags**: expandable-rows, tables, drilldown, data-display

## Implementation Pattern

```tsx
<tr>
  <td>
    <button type="button" aria-expanded={open} aria-controls={`row-${row.id}`} onClick={() => toggle(row.id)}
      aria-label={`${open ? 'Collapse' : 'Expand'} details for ${row.name}`}>
      {open ? '▾' : '▸'}
    </button>
  </td>
  <td>{row.name}</td>
</tr>
{open && <tr id={`row-${row.id}`}><td colSpan={colCount} className="bg-slate-950 p-4">{renderDetails(row)}</td></tr>}
```

## Common Pitfalls to Avoid

- Hardcoding `colSpan={4}` when a 5th column is later added breaks table border alignment
- Opening expanded content inside a non-`<tr>` `<div>` inside `<tbody>` produces invalid DOM nesting

## Verification Checklist

- [ ] Detail row is a valid `<tr><td colSpan={columns.length}>`
- [ ] Toggle button uses `aria-expanded` and descriptive `aria-label`
