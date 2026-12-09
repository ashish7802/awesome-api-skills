---
name: nielsen-10-usability-heuristics
title: "Structured Heuristic Evaluation (Nielsen’s 10 Usability Heuristics)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "UX Evaluation"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen Norman Group 10 Usability Heuristics"]
tags: ["heuristics", "usability-audit", "nng", "severity-rating"]
---

# Structured Heuristic Evaluation (Nielsen’s 10 Usability Heuristics)

> **Domain**: UX Research & Systems / UX Evaluation · **Difficulty**: Foundational

## Summary

Audit interfaces systematically against Jakob Nielsen’s 10 heuristics—Visibility of System Status, Match with Real World, User Control & Freedom, Consistency, Error Prevention, Recognition over Recall, Flexibility, Aesthetic Minimalism, Error Recovery, and Help—scored by severity (0–4).

## Authoritative Standards & Reference

- **Standards**: Nielsen Norman Group 10 Usability Heuristics
- **Reference**: https://www.nngroup.com/articles/ten-usability-heuristics/
- **Tags**: heuristics, usability-audit, nng, severity-rating

## Implementation Pattern

```ts
export type HeuristicSeverity = 0 | 1 | 2 | 3 | 4; // 0=none, 1=cosmetic, 2=minor, 3=major, 4=usability catastrophe
export interface HeuristicFinding {
  heuristic: 'VisibilityOfStatus' | 'UserControl' | 'ErrorPrevention' | 'RecognitionOverRecall' | 'Consistency';
  severity: HeuristicSeverity;
  location: string;
  recommendation: string;
}
```

## Common Pitfalls to Avoid

- Conducting a heuristic review with only 1 evaluator misses ~65% of usability issues—3 to 5 independent evaluators uncover ~75%+
- Treating heuristic evaluation as a substitute for testing with real end users

## Verification Checklist

- [ ] Scores each finding on a 0–4 severity scale (frequency, impact, persistence) to prioritize fixes
- [ ] Links every critique to a concrete observable heuristic violation and actionable fix
