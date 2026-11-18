# Complete Skill-by-Skill Baseline Audit (All 125 Existing Skills)

**Baseline Local Commit:** `9cd7e3130e35e3fc078786e6328be56107b3a505`  
**Upstream Commit:** `ashish7802/awesome-api-skills@af0e0bc1c4987800ed00fce1fcd6940e60966dde`  
**Skills Inspected:** 125 / 125 (100% — zero sampling)  
**Average Baseline Score:** 68.24 / 100  
**Grade Distribution:** A (90–100): 0 | B (80–89): 1 | C (70–79): 80 | D (50–69): 44 | F (<50): 0

## Grading Rubric & Anti-Inflation Rules

| Criterion | Max Points | Baseline Cap / Verification Rule |
| --- | ---: | --- |
| API Correctness | 25 | Capped at 22/25 without isolated execution; deducted for deprecated models/inaccuracies |
| Documentation Accuracy | 15 | Length, explicit Auth/Pitfalls sections, official docs link, zero broken links/placeholders |
| Working Examples | 15 | Real example files vs trivial stubs vs missing; capped at 11/15 without execution |
| Security | 15 | Env var handling, auth/webhook signature & production security guidance, no leaked secrets |
| Error Handling & Resilience | 10 | Error handling, rate limits (429/backoff), retries/timeouts/idempotency/pagination |
| Version Compatibility | 10 | Version + lastVerified metadata and absence of deprecated APIs/models |
| Metadata & Schema Quality | 5 | Raw JSON Schema compliance against `skill.schema.json` WITHOUT silent backfill |
| Test Coverage | 5 | Real executable assertions only (stub `console.log` / empty `it()` = 0/5) |

> **Verification Rule:** Because 0 of 125 skills pass raw JSON Schema validation without backfilling and 0 of 125 have real executable tests at baseline, **every existing skill begins with status `UNVERIFIED`** regardless of its documentation score, and **zero skills qualify for Grade A** at baseline.

## Key Aggregate Findings

- **Raw JSON Schema Compliance (no backfill):** 0 / 125 (0% — all 125 omit `id`, `tags`, `sdkLanguages`, and `authType`)
- **Skills with Real Example Files:** 86 / 125
- **Skills with Zero Real Examples:** 39 (24 stub-only, 15 empty/missing)
- **Skills with Real Executable Tests:** 0 / 125 (50 contain stub-only test files excluded from Vitest)
- **Skills with Broken Internal References:** 8 (azure-blob-storage, digitalocean, google-cloud-storage, paddle, railway, render, resend, turso)
- **Skills with Duplicate Graph Relationships:** 1 (pulumi)
- **Skills with Deprecated/Placeholder Content:** 12

## Individual Audit Records (All 125 Skills)

| # | Skill ID | Category | Size | Raw Schema | Real Ex (Stub) | Real Tests (Stub) | API (25) | Docs (15) | Ex (15) | Sec (15) | Res (10) | Ver (10) | Meta (5) | Test (5) | Total | Grade | Status | Key Findings |
| ---: | --- | --- | ---: | :---: | :---: | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :---: | --- |
| 1 | `algolia` | Search | 2124B | FAIL | 1 (1) | 0 (1) | 17 | 13 | 9 | 14 | 10 | 5 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); Unresolved placeholder graph text |
| 2 | `anthropic` | AI | 2416B | FAIL | 0 (3) | 0 (2) | 11 | 13 | 3 | 14 | 8 | 3 | 2 | 0 | **54** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); References older Claude 3 generation (+1 more) |
| 3 | `anthropic-mcp` | AI, Developer Tools | 1309B | FAIL | 1 (0) | 0 (0) | 16 | 8 | 9 | 9 | 4 | 9 | 2 | 0 | **57** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (1309B); No ## Authentication section (+2 more) |
| 4 | `argo-cd` | CI/CD, Infrastructure | 2562B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 5 | `auth0` | Authentication, Security | 2307B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 6 | `aws-dynamodb` | Databases, Cloud | 2215B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 7 | `aws-s3` | Cloud, Storage | 2272B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 8 | `azure-blob-storage` | Cloud, Storage | 2429B | FAIL | 1 (3) | 0 (1) | 21 | 9 | 9 | 14 | 8 | 9 | 1 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; Broken refs: relatedSkills:AWS S3, relatedSkills:Google Cloud Storage |
| 9 | `azure-openai` | AI, Enterprise | 2555B | FAIL | 0 (4) | 0 (1) | 17 | 13 | 2 | 11 | 8 | 9 | 2 | 0 | **62** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (4); Stub-only tests (1); No ## Authentication section |
| 10 | `better-auth` | Authentication | 2389B | FAIL | 2 (2) | 0 (1) | 18 | 15 | 11 | 14 | 5 | 9 | 2 | 0 | **74** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No rate-limit guidance |
| 11 | `better-sqlite3` | Databases | 959B | FAIL | 1 (0) | 0 (0) | 16 | 8 | 9 | 9 | 2 | 9 | 2 | 0 | **55** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (959B); No ## Authentication section (+2 more) |
| 12 | `biome` | Developer Tools | 2744B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 13 | `braintree` | Payments, Commerce | 2093B | FAIL | 0 (0) | 0 (0) | 17 | 11 | 4 | 14 | 4 | 9 | 2 | 0 | **61** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+2 more) |
| 14 | `bullmq` | Messaging, Developer Tools | 2595B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 8 | 9 | 2 | 0 | **74** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section |
| 15 | `caddy` | Infrastructure, Security | 2553B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 16 | `clerk` | Authentication, Security | 2595B | FAIL | 2 (2) | 0 (1) | 19 | 13 | 11 | 14 | 7 | 9 | 2 | 0 | **75** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 17 | `cloudflare` | Cloud, Security | 1978B | FAIL | 0 (3) | 0 (2) | 15 | 11 | 3 | 14 | 8 | 5 | 2 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); Unresolved placeholder graph text |
| 18 | `cloudflare-d1` | Databases, Cloud, Serverless | 1176B | FAIL | 1 (0) | 0 (0) | 16 | 8 | 9 | 9 | 2 | 9 | 2 | 0 | **55** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (1176B); No ## Authentication section (+2 more) |
| 19 | `cloudflare-workers` | Cloud, Developer Tools | 2782B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 20 | `cohere` | AI, Search, Machine Learning | 2406B | FAIL | 0 (0) | 0 (0) | 17 | 13 | 4 | 14 | 2 | 9 | 2 | 0 | **61** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No rate-limit guidance (+1 more) |
| 21 | `convex` | Databases, Cloud | 2540B | FAIL | 1 (3) | 0 (1) | 19 | 13 | 9 | 11 | 7 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 22 | `datadog` | Monitoring, DevOps | 2039B | FAIL | 0 (2) | 0 (1) | 15 | 13 | 3 | 14 | 8 | 5 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1); Unresolved placeholder graph text |
| 23 | `deepseek` | AI, Machine Learning | 2733B | FAIL | 0 (0) | 0 (0) | 20 | 15 | 4 | 14 | 8 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests |
| 24 | `deno-deploy` | Cloud, Developer Tools | 2545B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 25 | `digitalocean` | Cloud | 2452B | FAIL | 0 (4) | 0 (1) | 16 | 11 | 2 | 11 | 8 | 9 | 1 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (4); Stub-only tests (1); No ## Authentication section (+1 more) |
| 26 | `discord` | Messaging | 2166B | FAIL | 0 (3) | 0 (2) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2) |
| 27 | `docker` | Developer Tools, Infrastructure | 2310B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 28 | `drizzle` | Databases, Developer Tools | 3167B | FAIL | 1 (1) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 29 | `elevenlabs` | AI, Audio, Media | 1943B | FAIL | 0 (0) | 0 (0) | 17 | 11 | 4 | 14 | 2 | 9 | 2 | 0 | **59** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No rate-limit guidance (+1 more) |
| 30 | `eslint` | Developer Tools | 2708B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 31 | `express` | Backend Frameworks | 2385B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 8 | 9 | 2 | 0 | **75** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section |
| 32 | `fastapi` | Backend Frameworks | 2353B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 33 | `firebase` | Cloud, Databases | 2123B | FAIL | 2 (0) | 0 (1) | 17 | 13 | 11 | 14 | 8 | 5 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); Unresolved placeholder graph text |
| 34 | `fly` | Cloud, DevOps | 2647B | FAIL | 0 (4) | 0 (1) | 20 | 13 | 3 | 11 | 5 | 9 | 2 | 0 | **63** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (4); Stub-only tests (1); No ## Authentication section (+1 more) |
| 35 | `gemini` | AI | 2270B | FAIL | 0 (2) | 0 (1) | 15 | 15 | 3 | 14 | 8 | 5 | 2 | 0 | **62** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1); References deprecated Gemini 1.5 model family |
| 36 | `git` | Developer Tools | 1897B | FAIL | 1 (0) | 0 (0) | 21 | 11 | 9 | 11 | 5 | 9 | 2 | 0 | **68** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 37 | `github` | DevOps, Developer Tools | 2058B | FAIL | 0 (3) | 0 (2) | 15 | 13 | 3 | 14 | 8 | 5 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); Unresolved placeholder graph text |
| 38 | `github-actions` | CI/CD, Developer Tools | 2282B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 39 | `google-cloud-storage` | Cloud, Storage | 2445B | FAIL | 2 (2) | 0 (1) | 21 | 11 | 11 | 11 | 5 | 9 | 1 | 0 | **69** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance (+1 more) |
| 40 | `grafana` | Observability | 2308B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 41 | `groq` | AI, Performance, Machine Learning | 2264B | FAIL | 0 (0) | 0 (0) | 17 | 13 | 4 | 14 | 8 | 9 | 2 | 0 | **67** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests |
| 42 | `helm` | Developer Tools, Infrastructure | 2203B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 43 | `hono` | Backend Frameworks | 2089B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 44 | `inngest` | Developer Tools, Serverless, Workflows | 2193B | FAIL | 0 (0) | 0 (0) | 17 | 11 | 4 | 12 | 5 | 9 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+1 more) |
| 45 | `jaeger` | Observability | 2278B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 46 | `jwt` | Authentication, Security | 2735B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 14 | 5 | 9 | 2 | 0 | **74** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 47 | `kafka` | Messaging, Enterprise | 2767B | FAIL | 4 (1) | 0 (1) | 22 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **73** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 48 | `kubernetes` | Developer Tools, Infrastructure | 2471B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 49 | `langchain` | AI, Developer Tools | 3008B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 50 | `langgraph` | AI, Workflows, Developer Tools | 1550B | FAIL | 1 (0) | 0 (0) | 19 | 9 | 9 | 9 | 2 | 9 | 2 | 0 | **59** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance (+1 more) |
| 51 | `lemon-squeezy` | Payments, Finance | 2491B | FAIL | 2 (2) | 0 (1) | 21 | 13 | 11 | 11 | 10 | 9 | 2 | 0 | **77** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 52 | `linux` | Infrastructure, Enterprise | 2668B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 53 | `llamaindex` | AI, Developer Tools | 2907B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 54 | `loki` | Observability | 2250B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 55 | `mapbox` | Maps, Developer Tools | 2099B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 56 | `meilisearch` | Search, Databases | 2599B | FAIL | 1 (3) | 0 (1) | 19 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **68** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 57 | `mistral` | AI, Developer Tools | 2208B | FAIL | 0 (0) | 0 (0) | 17 | 13 | 4 | 14 | 2 | 9 | 2 | 0 | **61** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No rate-limit guidance (+1 more) |
| 58 | `mixpanel` | Analytics | 2397B | FAIL | 2 (2) | 0 (1) | 18 | 13 | 11 | 11 | 8 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 59 | `mongodb-atlas` | Databases, Cloud | 2029B | FAIL | 1 (1) | 0 (1) | 21 | 15 | 9 | 14 | 8 | 9 | 2 | 0 | **78** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1) |
| 60 | `mysql` | Databases | 2789B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 61 | `nats` | Messaging, DevOps | 2470B | FAIL | 2 (2) | 0 (1) | 18 | 13 | 11 | 11 | 8 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 62 | `neon` | Databases, Cloud | 3106B | FAIL | 1 (3) | 0 (1) | 22 | 13 | 9 | 11 | 8 | 9 | 2 | 0 | **74** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 63 | `nestjs` | Backend Frameworks | 2260B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 14 | 5 | 9 | 2 | 0 | **75** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 64 | `nextjs` | Frontend Frameworks | 2729B | FAIL | 3 (2) | 0 (0) | 22 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **73** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 65 | `nginx` | Developer Tools, Infrastructure | 2334B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 7 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 66 | `novu` | Communications, Developer Tools | 1681B | FAIL | 0 (0) | 0 (0) | 19 | 11 | 4 | 11 | 2 | 9 | 2 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+2 more) |
| 67 | `nuxt` | Frontend Frameworks | 2101B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 68 | `oauth2` | Authentication, Security | 2931B | FAIL | 1 (0) | 0 (0) | 22 | 15 | 9 | 14 | 5 | 9 | 2 | 0 | **76** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No rate-limit guidance |
| 69 | `okta` | Authentication, Enterprise | 2095B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 10 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 70 | `ollama` | AI, Developer Tools | 2777B | FAIL | 1 (1) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 71 | `openai` | AI, Developer Tools | 2355B | FAIL | 2 (1) | 0 (2) | 13 | 13 | 11 | 14 | 8 | 3 | 2 | 0 | **64** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (2); References legacy GPT-3.5 model; Unresolved placeholder graph text |
| 72 | `openid-connect` | Authentication, Security | 2782B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 14 | 5 | 9 | 2 | 0 | **74** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 73 | `opentelemetry` | Observability | 2309B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 74 | `paddle` | Payments, Finance | 2600B | FAIL | 1 (3) | 0 (1) | 22 | 11 | 9 | 11 | 7 | 9 | 1 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance (+1 more) |
| 75 | `pinecone` | Databases, AI | 2878B | FAIL | 2 (2) | 0 (1) | 22 | 13 | 11 | 11 | 8 | 9 | 2 | 0 | **76** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 76 | `plaid` | Payments, Finance | 2253B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 10 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 77 | `planetscale` | Databases, Cloud | 2980B | FAIL | 2 (2) | 0 (1) | 22 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **73** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 78 | `playwright` | Developer Tools, Testing | 2127B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 79 | `polar` | Payments, Commerce | 836B | FAIL | 1 (0) | 0 (0) | 13 | 8 | 9 | 11 | 4 | 9 | 2 | 0 | **56** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (836B); No ## Authentication section (+2 more) |
| 80 | `postgresql` | Databases | 2967B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 81 | `posthog` | Analytics | 2478B | FAIL | 2 (2) | 0 (1) | 18 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **69** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 82 | `postmark` | Email, Communications | 1713B | FAIL | 0 (0) | 0 (0) | 19 | 11 | 4 | 14 | 4 | 9 | 2 | 0 | **63** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+2 more) |
| 83 | `prettier` | Developer Tools | 2609B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 84 | `prisma` | Databases, Developer Tools | 2799B | FAIL | 2 (0) | 0 (0) | 22 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **73** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 85 | `prometheus` | Observability | 2165B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 86 | `pulumi` | Developer Tools, Infrastructure | 2273B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 1 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance (+1 more) |
| 87 | `qdrant` | AI, Databases, Search | 2620B | FAIL | 0 (0) | 0 (0) | 20 | 15 | 4 | 14 | 2 | 9 | 2 | 0 | **66** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No rate-limit guidance (+1 more) |
| 88 | `rabbitmq` | Messaging, Enterprise | 2631B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 89 | `railway` | Cloud, DevOps | 2467B | FAIL | 0 (4) | 0 (1) | 16 | 11 | 2 | 11 | 8 | 9 | 1 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (4); Stub-only tests (1); No ## Authentication section (+1 more) |
| 90 | `react` | Frontend Frameworks | 2249B | FAIL | 3 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 91 | `redis` | Databases | 2116B | FAIL | 1 (1) | 0 (1) | 17 | 13 | 9 | 14 | 8 | 5 | 2 | 0 | **68** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); Unresolved placeholder graph text |
| 92 | `redis-streams` | Messaging, Databases | 2656B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 93 | `render` | Cloud, DevOps | 2413B | FAIL | 0 (4) | 0 (1) | 19 | 11 | 3 | 11 | 10 | 9 | 1 | 0 | **64** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (4); Stub-only tests (1); No ## Authentication section (+1 more) |
| 94 | `replicate` | AI, Media, Machine Learning | 2081B | FAIL | 0 (0) | 0 (0) | 19 | 15 | 4 | 14 | 4 | 9 | 2 | 0 | **67** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No rate-limit guidance (+1 more) |
| 95 | `resend` | Messaging | 2696B | FAIL | 2 (2) | 0 (1) | 22 | 9 | 11 | 11 | 8 | 9 | 1 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; Broken refs: relatedSkills:React-Email, md_link:../react-email/SKILL.md |
| 96 | `revenuecat` | Payments, Finance | 2404B | FAIL | 1 (3) | 0 (1) | 21 | 13 | 9 | 14 | 7 | 9 | 2 | 0 | **75** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 97 | `sendgrid` | Messaging | 2010B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 98 | `sentry` | Monitoring | 2253B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 99 | `shopify` | Commerce | 2148B | FAIL | 1 (1) | 0 (1) | 21 | 15 | 9 | 14 | 10 | 9 | 2 | 0 | **80** | **B** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1) |
| 100 | `slack` | Messaging, Productivity | 2124B | FAIL | 0 (2) | 0 (1) | 19 | 15 | 3 | 14 | 8 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (2); Stub-only tests (1) |
| 101 | `sqlite` | Databases | 2635B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 7 | 9 | 2 | 0 | **73** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 102 | `stripe` | Payments, Commerce | 2565B | FAIL | 0 (3) | 0 (2) | 16 | 13 | 3 | 14 | 10 | 5 | 2 | 0 | **63** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); Unresolved placeholder graph text |
| 103 | `supabase` | Databases, Authentication | 2155B | FAIL | 0 (3) | 0 (2) | 15 | 13 | 3 | 14 | 8 | 5 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); Unresolved placeholder graph text |
| 104 | `supabase-ssr` | Authentication, Databases, Security | 996B | FAIL | 1 (0) | 0 (0) | 16 | 10 | 9 | 12 | 2 | 9 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (996B); No rate-limit guidance (+1 more) |
| 105 | `sveltekit` | Frontend Frameworks | 2144B | FAIL | 3 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 106 | `svix` | Developer Tools, Security, Communications | 1822B | FAIL | 0 (0) | 0 (0) | 17 | 9 | 4 | 11 | 4 | 9 | 2 | 0 | **56** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+2 more) |
| 107 | `terraform` | Developer Tools, Infrastructure | 2328B | FAIL | 1 (0) | 0 (0) | 21 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **70** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 108 | `traefik` | Infrastructure, Developer Tools | 2973B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 109 | `trigger-dev` | Developer Tools, Serverless, Workflows | 2186B | FAIL | 0 (0) | 0 (0) | 19 | 13 | 4 | 11 | 7 | 9 | 2 | 0 | **65** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+1 more) |
| 110 | `trpc` | Backend Frameworks, Developer Tools | 2163B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 111 | `turborepo` | Developer Tools | 2584B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 112 | `turso` | Databases, Cloud | 2633B | FAIL | 1 (4) | 0 (1) | 19 | 11 | 9 | 11 | 5 | 9 | 1 | 0 | **65** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance (+1 more) |
| 113 | `twilio` | Messaging | 1954B | FAIL | 0 (3) | 0 (2) | 19 | 13 | 3 | 14 | 8 | 9 | 2 | 0 | **68** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2) |
| 114 | `typesense` | Search, Databases | 2516B | FAIL | 1 (3) | 0 (1) | 19 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **68** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section; No rate-limit guidance |
| 115 | `unkey` | Security, Developer Tools, Serverless | 1952B | FAIL | 0 (0) | 0 (0) | 17 | 9 | 4 | 14 | 5 | 9 | 2 | 0 | **60** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+1 more) |
| 116 | `upstash` | Databases, Messaging | 2499B | FAIL | 2 (2) | 0 (1) | 18 | 13 | 11 | 11 | 8 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only tests (1); No ## Authentication section |
| 117 | `upstash-ratelimit` | Security, Serverless, Databases | 1000B | FAIL | 1 (0) | 0 (0) | 16 | 8 | 9 | 9 | 5 | 9 | 2 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (1000B); No ## Authentication section (+1 more) |
| 118 | `vercel` | Cloud, DevOps | 1922B | FAIL | 0 (3) | 0 (2) | 15 | 11 | 3 | 14 | 8 | 5 | 2 | 0 | **58** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); Stub-only examples (3); Stub-only tests (2); Unresolved placeholder graph text |
| 119 | `vercel-ai-sdk` | AI, Developer Tools, Frontend Frameworks | 2097B | FAIL | 1 (0) | 0 (0) | 19 | 13 | 9 | 12 | 7 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No rate-limit guidance |
| 120 | `vitest` | Testing, Developer Tools | 2709B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 14 | 7 | 9 | 2 | 0 | **76** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 121 | `vllm` | AI, Infrastructure | 2706B | FAIL | 1 (0) | 0 (0) | 22 | 13 | 9 | 11 | 5 | 9 | 2 | 0 | **71** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 122 | `vue` | Frontend Frameworks | 2041B | FAIL | 2 (0) | 0 (0) | 21 | 13 | 11 | 11 | 5 | 9 | 2 | 0 | **72** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section; No rate-limit guidance |
| 123 | `weaviate` | AI, Databases, Search | 2243B | FAIL | 0 (0) | 0 (0) | 17 | 11 | 4 | 11 | 2 | 9 | 2 | 0 | **56** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No example files; No tests; No ## Authentication section (+2 more) |
| 124 | `xquik` | Developer Tools, AI | 3733B | FAIL | 2 (0) | 0 (0) | 22 | 13 | 11 | 11 | 10 | 9 | 2 | 0 | **78** | **C** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; No ## Authentication section |
| 125 | `zod` | Developer Tools, Security | 1293B | FAIL | 1 (0) | 0 (0) | 13 | 8 | 9 | 9 | 4 | 9 | 2 | 0 | **54** | **D** | UNVERIFIED | Fails strict schema (missing: id, tags, sdkLanguages, authType); No tests; Thin SKILL.md (1293B); No ## Authentication section (+2 more) |

## Detailed Breakdown of Critical Skill Defects

### 1. Skills with Zero Real Example Files (15 skills)
- `anthropic` (3 stub files, score 54/D)
- `auth0` (2 stub files, score 70/C)
- `aws-dynamodb` (2 stub files, score 70/C)
- `aws-s3` (2 stub files, score 70/C)
- `azure-openai` (4 stub files, score 62/D)
- `braintree` (0 stub files, score 61/D)
- `cloudflare` (3 stub files, score 58/D)
- `cohere` (0 stub files, score 61/D)
- `datadog` (2 stub files, score 60/D)
- `deepseek` (0 stub files, score 72/C)
- `digitalocean` (4 stub files, score 58/D)
- `discord` (3 stub files, score 70/C)
- `elevenlabs` (0 stub files, score 59/D)
- `fly` (4 stub files, score 63/D)
- `gemini` (2 stub files, score 62/D)
- `github` (3 stub files, score 60/D)
- `groq` (0 stub files, score 67/D)
- `inngest` (0 stub files, score 60/D)
- `mapbox` (2 stub files, score 70/C)
- `mistral` (0 stub files, score 61/D)
- `novu` (0 stub files, score 58/D)
- `okta` (2 stub files, score 72/C)
- `plaid` (2 stub files, score 72/C)
- `postmark` (0 stub files, score 63/D)
- `qdrant` (0 stub files, score 66/D)
- `railway` (4 stub files, score 58/D)
- `render` (4 stub files, score 64/D)
- `replicate` (0 stub files, score 67/D)
- `sendgrid` (2 stub files, score 70/C)
- `sentry` (2 stub files, score 70/C)
- `slack` (2 stub files, score 70/C)
- `stripe` (3 stub files, score 63/D)
- `supabase` (3 stub files, score 60/D)
- `svix` (0 stub files, score 56/D)
- `trigger-dev` (0 stub files, score 65/D)
- `twilio` (3 stub files, score 68/D)
- `unkey` (0 stub files, score 60/D)
- `vercel` (3 stub files, score 58/D)
- `weaviate` (0 stub files, score 56/D)

### 2. Thin SKILL.md Files (< 1,500 bytes)
- `anthropic-mcp`: 1309 bytes (score 57/D)
- `better-sqlite3`: 959 bytes (score 55/D)
- `cloudflare-d1`: 1176 bytes (score 55/D)
- `polar`: 836 bytes (score 56/D)
- `supabase-ssr`: 996 bytes (score 60/D)
- `upstash-ratelimit`: 1000 bytes (score 58/D)
- `zod`: 1293 bytes (score 54/D)

### 3. Broken Internal References & Duplicate Relationships
- `azure-blob-storage`: relatedSkills:AWS S3, relatedSkills:Google Cloud Storage
- `digitalocean`: relatedSkills:AWS S3
- `google-cloud-storage`: relatedSkills:AWS S3
- `paddle`: relatedSkills:Lemon Squeezy
- `railway`: relatedSkills:Fly.io
- `render`: relatedSkills:Fly.io
- `resend`: relatedSkills:React-Email, md_link:../react-email/SKILL.md
- `turso`: relatedSkills:Fly.io
- `pulumi`: duplicate relationship terraform:alternative_to

### 4. Deprecated Models, Placeholders & Verified API Inaccuracies
- `algolia`: Unresolved placeholder graph text
- `anthropic`: References older Claude 3 generation; Unresolved placeholder graph text
- `cloudflare`: Unresolved placeholder graph text
- `datadog`: Unresolved placeholder graph text
- `firebase`: Unresolved placeholder graph text
- `gemini`: References deprecated Gemini 1.5 model family
- `github`: Unresolved placeholder graph text
- `openai`: References legacy GPT-3.5 model; Unresolved placeholder graph text
- `redis`: Unresolved placeholder graph text
- `stripe`: Unresolved placeholder graph text
- `supabase`: Unresolved placeholder graph text
- `vercel`: Unresolved placeholder graph text
- `README.md` & `docs/BENCHMARKS_AND_EXAMPLES.md` (Resend): Claims `resend.batch.send()` sends 500 emails in one HTTP request; official Resend Batch API documentation specifies a maximum of **100 emails per request** (and attachments are unsupported in batch calls).
