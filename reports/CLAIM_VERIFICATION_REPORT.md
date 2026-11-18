# Claim Verification Report

**Audit Date:** 2026-11-18  
**Baseline Commit:** `9cd7e3130e35e3fc078786e6328be56107b3a505`  
**Methodology:** Every technical claim in `README.md`, `SPECIFICATION.md`, `docs/`, badges, and generated metadata was traced to its implementation, tested independently, and classified as `VERIFIED`, `PARTIALLY VERIFIED`, `FALSE`, `OUTDATED`, or `NOT TESTABLE`.

---

## Summary Verdict Table

| # | Claim | Source | Verdict | Evidence Summary |
| ---: | --- | --- | :---: | --- |
| 1 | **125 verified skills** | `README.md`, badges, UI (`HomeView.tsx`) | **FALSE** | 125 skill directories exist, but **0/125** pass raw `skill.schema.json`, **0/125** have real executable tests, **15/125** have zero real examples, and `awesome-api update` stamps `lastVerified` blindly without checking anything. |
| 2 | **15 technical domains** | `README.md` | **PARTIALLY VERIFIED** | `README.md` manually groups skills into 15 tables, but `skills/*/metadata.json` actually uses **32 distinct category strings** (including overlapping labels such as `Monitoring`/`Observability` and `Messaging`/`Communications`). |
| 3 | **169 automated tests across 13 test suites** | `README.md`, `docs/internal/` | **PARTIALLY VERIFIED** | Fails on a clean clone (`7/13` suites fail prior to `npm run build:packages`). After building, `169` tests across `13` suites pass, **but 125 of 169 (74.0%)** are a single `it.each` loop in `packages/validator/tests/catalog.test.ts` invoking a validator that fabricates missing fields. Only 44 tests exercise package logic; 59 files in `skills/*/tests/` are unexecuted stubs. |
| 4 | **273 knowledge graph edges** | `README.md` | **FALSE / OUTDATED** | Matches **zero** files in the repository: `registry/graph.json` has `248` edges (`116` nodes), `registry/graph-health.json` has `213` edges (`100` nodes), `registry/graph-statistics.json` has `216` edges (`101` nodes), and `src/data/skillsData.json` has `272` edges (`125` nodes). |
| 5 | **125/125 schema validation (SKILL.md v1.0)** | `README.md`, `npm run validate:skills` | **FALSE** | Raw AJV validation against `packages/shared-types/schema/skill.schema.json` yields **0/125 passing**. All 125 `metadata.json` files omit required fields `id`, `tags`, `sdkLanguages`, and `authType`. `packages/validator/src/rules/index.ts:103-122` silently fabricates default values before calling AJV. |
| 6 | **Workspace parsing ~43.6 ms** | `README.md`, `docs/BENCHMARKS_AND_EXAMPLES.md` | **OUTDATED / PARTIALLY VERIFIED** | Independent baseline run of `npm run benchmark` measured `19.90 ms` for 125 skills on Node v22.23.2 (4 vCPU Linux), but the original script only ran a single un-repeated pass without cold/warm separation, p50/p95 percentiles, or hardware specs. |
| 7 | **Inverted-index search (<1 ms)** | `README.md`, `docs/BENCHMARKS_AND_EXAMPLES.md` | **FALSE** | Neither `packages/registry/src/search/index.ts`, `packages/cli/src/commands/search.ts`, nor `scripts/dev/benchmark.js` implements an inverted index. All three perform linear `.filter()` scans. Baseline `benchmark.js` measured `1.37 ms` (above 1 ms). |
| 8 | **CLI search example: `search "embeddings vector rag"`** | `README.md` | **FALSE** | Running `node packages/cli/dist/bin.js search "embeddings vector rag"` returns **0 results** (`No results for "embeddings vector rag"`) because `scoreSkill()` only checks literal substring inclusion without tokenizing multi-word queries. |
| 9 | **Resend batch API sends 500 emails in 1 HTTP call** | `README.md`, `docs/BENCHMARKS_AND_EXAMPLES.md` | **FALSE** | Verified against official Resend API documentation (`resend.com/docs/api-reference/emails/send-batch-emails`): the hard limit is **100 emails per batch request** (and attachments are not supported in batch requests). |
| 10 | **Official / production-ready skill descriptions** | `README.md`, `create-skill.ts`, `metadata.json` | **FALSE** | None of the skills are vendor-maintained official packages. `create-skill.ts:54` stamps `"Official SKILL.md context file..."` onto unverified scaffolds. `openai` still mentions `GPT-3.5`; `gemini` focuses on deprecated `Gemini 1.5`; 7 skills are <1,500 bytes; 11 skills contain unresolved `- No graph relationships yet` placeholders. |
| 11 | **Runnable code examples across all skills** | `README.md` | **PARTIALLY VERIFIED** | 211 of 242 files in `skills/*/examples/` contain meaningful snippets, but 29 are trivial 1-line stubs (`console.log('Initialize ...')`), 2 are `not-applicable.*`, and **15 skills have zero real example files**. None are executed in CI. |
| 12 | **"Verified API Benchmarks" in UI** | `scripts/dev/api-benchmarks-catalog.js`, UI | **FALSE** | Latency (p50/p99), throughput, and SLA figures in `api-benchmarks-catalog.js` are static hand-authored estimates with zero measurement harness or reproducible telemetry. |
| 13 | **Supported AI Agents (Claude Code, Cursor, Codex, etc.)** | `README.md`, `SPECIFICATION.md` | **PARTIALLY VERIFIED** | Skills follow plain Markdown + `metadata.json` which can be loaded by agent tools via `install --target=<dir>`, though `metadata.json` files omit `supportedAgents` at baseline and no automated agent-compatibility integration test exists. |
| 14 | **CLI functionality** | `README.md`, `docs/CLI_USAGE.md` | **PARTIALLY VERIFIED** | Most commands run after `build:packages`, but `install`/`uninstall` have a HIGH-severity path traversal bug via `--target`, `update` fabricates `lastVerified` dates, `search` fails multi-word queries, `completion` is a stub, and `doctor` prints a stale `Ghost7802` clone URL. |
| 15 | **SDK functionality (`@awesome-api-skills/sdk`)** | `packages/sdk` | **PARTIALLY VERIFIED** | Plugin registration, lifecycle, and event bus work in unit tests, but `SDKCore.isCompatible()` uses `apiVersion.startsWith(MIN_SUPPORTED_VERSION.split('.')[0])`, falsely accepting `"10.0.0"` as compatible with `"1.0.0"`. |
| 16 | **Registry integrity & remote registry** | `packages/registry`, `registry/*` | **PARTIALLY VERIFIED** | Local registry loading works, but `RemoteRegistry` is a stub, `SearchIndex` crashes if `tags`/`sdkLanguages` are undefined, and generated registry files (`graph.json`, `graph-health.json`, `graph-statistics.json`) disagree on node and edge counts (100 vs 101 vs 116 vs 125). |
| 17 | **Security & reliability posture** | `SECURITY.md`, `docs/internal/TRUST_REPORT.md` | **PARTIALLY VERIFIED** | Dependency audit is clean (`0` npm vulnerabilities) and no real secrets or prompt-injection payloads exist in `skills/*`. However, `uninstall.ts` allows arbitrary recursive deletion outside the workspace via `--target`, `SECURITY.md` lists an invalid email domain (`security@awesome.api`), and `npm ci`/`npm audit` fail due to missing `package-lock.json`. |

---

## Verification Evidence Logs (Key Commands)

1. **Raw Schema Validation Check:**
   - Script loaded `packages/shared-types/schema/skill.schema.json` directly with `validateSkillMetadata()` (bypassing `V-004` backfill): `0 / 125` passed. Every skill missed `id`, `tags`, `sdkLanguages`, and `authType`.
2. **Clean-Clone Test Run:**
   - `npm test` prior to `npm run build:packages`: `7 failed | 6 passed (13)` test files, `2 failed | 19 passed (21)` tests.
   - `npm test` after `npm run build:packages`: `13 passed (13)` test files, `169 passed (169)` tests (`packages/validator/tests/catalog.test.ts` accounts for `125` of `169`).
3. **CLI Multi-Word Search Verification:**
   - Command: `node packages/cli/dist/bin.js search "embeddings vector rag"`
   - Output: `No results for "embeddings vector rag"`
4. **Resend Batch Limit Verification:**
   - Official docs (`https://resend.com/docs/api-reference/emails/send-batch-emails`): *"Trigger up to 100 batch emails at once."* Attachments and scheduling are unsupported in batch mode; default rate limit is 2–10 req/sec depending on plan.
