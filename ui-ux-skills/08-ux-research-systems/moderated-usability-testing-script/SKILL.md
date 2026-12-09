---
name: moderated-usability-testing-script
title: "Non-Leading Moderated Usability Testing & Task Scenarios"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Usability Testing"
difficulty: Foundational
version: "1.0.0"
standards: ["ISO 9241-11 Usability", "NN/g Usability Testing 101"]
tags: ["usability-testing", "task-scenarios", "research", "moderation"]
---

# Non-Leading Moderated Usability Testing & Task Scenarios

> **Domain**: UX Research & Systems / Usability Testing · **Difficulty**: Foundational

## Summary

Write realistic, goal-oriented usability test scenarios ("Find an authentication skill supporting Claude Code and copy its prompt") without embedding UI label hints ("Click the Filter pill"), observing behavior over opinions.

## Authoritative Standards & Reference

- **Standards**: ISO 9241-11 Usability, NN/g Usability Testing 101
- **Reference**: https://www.nngroup.com/articles/usability-testing-101/
- **Tags**: usability-testing, task-scenarios, research, moderation

## Implementation Pattern

```markdown
### Good Non-Leading Task Prompt
> "You are adding payment webhooks to a Node.js app and want a ready-made skill for Cursor. Show me how you would find one and check its security pitfalls."

### Avoid (Leading / Gives Away UI Labels)
> "Click Catalog, select Payments, click Cursor, and open the Pitfalls tab."
```

## Common Pitfalls to Avoid

- Using exact button labels from the interface inside the task prompt tests reading comprehension instead of real discoverability
- Explaining how the UI works mid-task or defending design decisions biases participant behavior

## Verification Checklist

- [ ] Tests 5 representative users per iteration to uncover ~85% of major usability barriers
- [ ] Uses open-ended neutral probes ("What did you expect to happen there?") instead of leading questions
