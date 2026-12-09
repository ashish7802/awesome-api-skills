---
name: feedback-loop-changelog-discoverability
title: "Contextual What’s-New & Non-Blocking Feature Discovery"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Product UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Product-Led UX Discovery Patterns"]
tags: ["feature-discovery", "changelog", "non-blocking", "retention"]
---

# Contextual What’s-New & Non-Blocking Feature Discovery

> **Domain**: UX Research & Systems / Product UX · **Difficulty**: Foundational

## Summary

Surface major new capabilities (like newly added skill domains or keyboard shortcuts) via a subtle dismissible header chip or inline What’s New drawer rather than intrusive modal popups that interrupt returning users mid-task.

## Authoritative Standards & Reference

- **Standards**: Product-Led UX Discovery Patterns
- **Reference**: https://www.nngroup.com/articles/popups/
- **Tags**: feature-discovery, changelog, non-blocking, retention

## Implementation Pattern

```markdown
### Non-Intrusive Announcement Principles
- Never show full-screen "What's New!" takeover modals on login.
- Use a subtle indicator badge or dismissible inline strip that stays out of the primary task path.
- Remember dismissal in user preferences so dismissed notices never re-appear.
```

## Common Pitfalls to Avoid

- Stacking a cookie banner, newsletter popup, chat bubble, and "What’s New" modal simultaneously on load drives immediate exits
- Leaving "NEW" badges permanently on features shipped 18 months ago

## Verification Checklist

- [ ] Announcements never block primary workspace interactions
- [ ] Includes clear expiration or persistent user dismissal
