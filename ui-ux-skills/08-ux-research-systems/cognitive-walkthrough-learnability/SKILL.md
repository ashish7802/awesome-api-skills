---
name: cognitive-walkthrough-learnability
title: "New-User Learnability Audits via Cognitive Walkthroughs"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Evaluation"
difficulty: Intermediate
version: "1.0.0"
standards: ["Cognitive Walkthrough (Wharton, Rieman, Lewis, Polson)"]
tags: ["cognitive-walkthrough", "learnability", "onboarding", "ux-evaluation"]
---

# New-User Learnability Audits via Cognitive Walkthroughs

> **Domain**: UX Research & Systems / UX Evaluation · **Difficulty**: Intermediate

## Summary

Evaluate first-time learnability step-by-step by asking 4 structured questions at every click: Will the user try to achieve this effect? Notice the control? Associate the control with the effect? Understand the feedback after acting?

## Authoritative Standards & Reference

- **Standards**: Cognitive Walkthrough (Wharton, Rieman, Lewis, Polson)
- **Reference**: https://www.nngroup.com/articles/cognitive-walkthroughs/
- **Tags**: cognitive-walkthrough, learnability, onboarding, ux-evaluation

## Implementation Pattern

```markdown
### The 4 Cognitive Walkthrough Questions (Per Step)
1. **Intent**: Will the new user realistically want to take this step right now?
2. **Visibility**: Is the action control clearly visible and noticeable?
3. **Labeling**: Does the label/icon clearly match the user's goal?
4. **Feedback**: After clicking, is it unmistakable that progress occurred?
```

## Common Pitfalls to Avoid

- Evaluating flows with the mindset of a power user who built the app instead of a zero-context first-time visitor
- Skipping Step 4 (Feedback)—many flows have visible buttons that give zero confirmation after clicking

## Verification Checklist

- [ ] Walks through the top 3 first-time user journeys click by click
- [ ] Fixes any step where Question 2 (Visibility) or Question 4 (Feedback) fails
