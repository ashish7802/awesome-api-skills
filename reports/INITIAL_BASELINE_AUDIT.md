# Initial Baseline Audit Report

**Audit Date:** 2026-11-18  
**Audited Repository:** `https://github.com/ashish7802/awesome-api-skills`  
**Local Baseline Commit:** `9cd7e3130e35e3fc078786e6328be56107b3a505` (branch `baseline`)  
**Upstream Default Branch / HEAD:** `master` @ `af0e0bc1c4987800ed00fce1fcd6940e60966dde` (`2026-11-05T04:11:25Z`, author `"Eclipse Ghost"`, commit `"Merge pull request #25 from ashish7802/dependabot/github_actions/actions/setup-node-7"`)  
**Audit Branch:** `audit/independent-verification`  
**Runtime Environment:** `Node.js v22.23.2`, `npm 10.9.8`, `Linux x86_64 (4.19.0-gvisor)`, `4 vCPU`, `12 GiB RAM`

---

## 1. Repository Ownership & Lineage Verification (`ashish7802` vs `Ghost7802`)

Live GitHub HTTP verification confirms:

- Canonical repository URL: `https://github.com/ashish7802/awesome-api-skills` (`HTTP/2 200`, default branch `master`).
- Legacy URL `https://github.com/Ghost7802/awesome-api-skills` returns `HTTP/2 301` redirecting to `https://github.com/ashish7802/awesome-api-skills`. The repository owner renamed their GitHub handle from `Ghost7802` to `ashish7802`.
- **Stale `Ghost7802` references still present in the codebase at baseline:**
  - `README.md` (clone commands, badges, repository links)
  - `CONTRIBUTING.md` (clone & PR instructions)
  - `src/components/Navbar.tsx` (GitHub repository header link)
  - `packages/cli/src/commands/doctor.ts` (suggested clone command on line 63)
  - `packages/generator/src/plugins/index.ts` (canonical URLs in sitemap/docs output)
  - `snapshots/sitemap.xml`
  - `launch/*` and `docs/internal/*`

---

## 2. Repository Structure & Canonical vs Generated Files

### Canonical Source Files
- `skills/<skill-id>/SKILL.md`, `metadata.json`, `examples/*`, `prompts/*`, `tests/*` — 125 skill directories.
- `packages/shared-types` — JSON schemas (`skill.schema.json`, `config.schema.json`, `manifest.schema.json`, `registry.schema.json`) and TypeScript types/validators.
- `packages/validator` — Rule engine (`ValidatorEngine`, rules `V-001` through `V-004`).
- `packages/registry` — Local/remote registry loaders, cache, resolver, and search module.
- `packages/generator` — Knowledge graph generator, cache, pipeline, and output plugins.
- `packages/sdk` — Plugin SDK (`SDKCore`, lifecycle, event bus, errors).
- `packages/core` — Dependency injection container, workspace/config/validation/generation managers.
- `packages/cli` — CLI binary (`awesome-api`) with 20 subcommands.
- `src/` — React + Vite interactive catalog, Knowledge Graph visualizer, CLI Terminal simulator, and Documentation browser.
- `api/` — Vercel serverless endpoints (`/api/skills`, `/api/search`, `/api/validate`).
- `scripts/dev/` — Generation, enrichment, validation, dogfood snapshot, and benchmark scripts.

### Generated / Derived Artifacts (Out of Sync at Baseline)
| Artifact | Recorded Skill Count | Recorded Graph Edges | Matches Actual `skills/` (125)? |
| --- | ---: | ---: | :---: |
| `skills/*/` (Source of Truth) | 125 | N/A | Source |
| `registry/graph-health.json` | 100 | 213 | NO (-25 skills) |
| `registry/graph-statistics.json` | 101 | 216 | NO (-24 skills) |
| `registry/graph.json` | 116 | 248 | NO (-9 skills) |
| `docs/index.html` | 116 | N/A | NO (-9 skills) |
| `src/data/skillsData.json` | 125 | 272 | Skills yes, edges != README (273) |
| `README.md` (claimed) | 125 | 273 | Edge count matches ZERO files |

### Missing / Abandoned / Duplicated Files
- **Missing `package-lock.json`:** `CONTRIBUTING.md` and `packages/cli/src/commands/doctor.ts` instruct users to run `npm ci`, which fails without a lockfile; `npm audit` also fails with `ENOLOCK`.
- **Placeholder/Stub implementations:**
  - `packages/registry/src/registry-types/remote.ts` (stub remote registry).
  - `packages/cli/src/commands/completion.ts` (stub completion output).
  - 59 files under `skills/*/tests/` — **0 of 59** contain real assertions (26 are 1-line `console.log('Tested ...')` stubs; 33 are empty `it('should work', () => {})` stubs) and all are excluded from `vitest.config.ts`.
  - 29 files under `skills/*/examples/` are trivial stubs (`console.log('Initialize ...')` or single-line comments); 15 skills have zero real example files.
- **Duplicate/stale artifacts:** `docs/internal/` contains self-authored promotional audit/trust reports; `packages/core/custom-dist/search-index.json` is a committed test build output.

---

## 3. Clean-Clone Baseline Execution Results

| Command | Result (Clean Clone) | Result (After `npm run build:packages`) | Notes |
| --- | --- | --- | --- |
| `npm test` | **FAIL** (`7/13` files failed, `2/21` tests failed) | **PASS** (`13/13` files, `169/169` tests, 2.89s) | Workspace packages reference `dist/index.js` before build; 125/169 tests are a single `it.each` schema-backfill loop. |
| `npm run validate:skills` | **FAIL** (`MODULE_NOT_FOUND: packages/cli/dist/bin.js`) | **PASS** (`125 skills checked`, 0 diagnostics) | Masks `0/125` raw schema compliance via silent field fabrication in `V-004`. |
| `npm run build:packages` | **PASS** (`EXIT=0`) | **PASS** | Compiles all 7 workspace packages cleanly. |
| `npm run test:snapshots` | N/A | **PASS** (`EXIT=0`) | Leaves untracked `build-health.json` in repo root. |
| `node packages/cli/dist/bin.js search "embeddings vector rag"` | N/A | **0 RESULTS** | Exact README example fails because CLI search does not tokenize multi-word queries. |
| `npx eslint packages src` | **FAIL** (7 errors) | **FAIL** (7 errors) | `npm run lint` actually runs `tsc`, hiding 7 ESLint errors in `src/`. |
| `npm audit` (root) | **FAIL** (`ENOLOCK`) | **FAIL** (`ENOLOCK`) | Isolated temp-lockfile audit over 399 deps: **0 vulnerabilities**. |

---

## 4. Baseline Conclusion

The repository contains a well-structured TypeScript monorepo and React catalog UI with 125 skill directories and zero vulnerable npm dependencies, **but its verification system, reported metrics, derived registry artifacts, CLI security boundaries, and documentation claims are not independently trustworthy at baseline.** Subsequent reports document every individual claim, all 125 skills, security vulnerabilities, and platform defects prior to remediation.
