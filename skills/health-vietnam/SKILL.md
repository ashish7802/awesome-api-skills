---
name: health-vietnam
description: Zero-auth remote MCP server and OpenAPI clinical calculator, medical guide, and healthcare directory skill for Vietnam and Asia-Pacific workflows.
---

# Health Vietnam

> **Verification Tier:** `documentation_checked` (verified against live MCP discovery and OpenAPI specs on `2026-12-19`)

## Overview
Health Vietnam exposes a read-only, zero-authentication Streamable HTTP Model Context Protocol (MCP) server alongside OpenAPI JSON endpoints and 5 installable `SKILL.md` clinical/nutrition skills covering 16 WHO Asia-Pacific clinical calculators (41 web tools), medical guides, healthcare job listings, and a 15-language Vietnamese healthcare directory.

- **Remote MCP Endpoint:** `https://healthvietnam.com/mcp` (12 read-only tools)
- **MCP Discovery:** `https://healthvietnam.com/.well-known/mcp.json`
- **OpenAPI Spec:** `https://healthvietnam.com/openapi.json`
- **Source & Clinical Skills (CC BY 4.0):** `https://github.com/healthvietnam/healthvietnam.com`

## Authentication
No API key, OAuth flow, or account token is required for read-only MCP and OpenAPI discovery endpoints.

## Core MCP Tools
- `search_medical_guides` / `search_medical_hubs` / `list_health_topics` — Search evidence-grounded medical and nutrition guides.
- `recommend_clinical_tools` / `calculate_health_metric` / `get_clinical_methodology` — Discover and run WHO Asia-Pacific clinical calculators (BMI, BMR/TDEE, eGFR, child growth z-scores, and more).
- `get_medical_knowledge_graph` / `get_health_quiz_methodology` — Query structured medical concept links and quiz rubrics.
- `search_medical_directory` / `search_healthcare_jobs` / `get_career_knowledge_graph` / `calculate_vn_salary_benefits` — Query the 15-language healthcare directory, healthcare jobs, and Vietnam salary/social-insurance rules.

## Common Workflows
1. Send a JSON-RPC `tools/list` request to `https://healthvietnam.com/mcp` to inspect tool schemas dynamically.
2. Call `recommend_clinical_tools` or `calculate_health_metric` via `tools/call` with de-identified numeric parameters.
3. Cross-check `get_clinical_methodology` before citing cutoffs or formulas.

```typescript
const res = await fetch('https://healthvietnam.com/mcp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
});
const { result } = await res.json();
```

## Error Handling & Rate Limits
Handle HTTP `429` and `5xx` responses with bounded exponential backoff, a strict request timeout (`10s`), and JSON-RPC error object inspection (`data.error`).

## Security & Privacy
- Never transmit personally identifiable information (PII) or protected health information (PHI) in prompts or tool arguments.
- Treat outputs as clinical reference support, not a substitute for licensed medical judgment.

## References
- [Health Vietnam GitHub Repository](https://github.com/healthvietnam/healthvietnam.com)
- [MCP Discovery Document](https://healthvietnam.com/.well-known/mcp.json)
- [OpenAPI Specification](https://healthvietnam.com/openapi.json)

## Why use this skill
Use this when your agent needs grounded Vietnamese/Asia-Pacific health guidance, WHO Asia-Pacific thresholds, or local healthcare salary/directory lookups without maintaining local datasets or API keys.

## AI pitfalls
- Inventing tool names instead of calling `tools/list` against `https://healthvietnam.com/mcp`
- Applying Western BMI cutoffs instead of WHO Asia-Pacific cutoffs
- Including patient identifiers in read-only web requests

## Production checklist
- [ ] De-identified numeric inputs only (zero PHI/PII)
- [ ] Request timeouts and JSON-RPC error handling in place
- [ ] Clinical cutoffs verified with `get_clinical_methodology`

## Related skills
- [`anthropic-mcp`](../anthropic-mcp/SKILL.md) — integrates with

---
> **Last Verified:** 2026-12-19
