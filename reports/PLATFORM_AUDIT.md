# Platform & Tooling Audit Report

**Audit Date:** 2026-11-18  
**Baseline Commit:** `9cd7e3130e35e3fc078786e6328be56107b3a505`  
**Scope:** Monorepo build system, all 7 packages (`shared-types`, `validator`, `registry`, `generator`, `sdk`, `core`, `cli`), React + Vite application (`src/`), Vercel API routes (`api/`), scripts (`scripts/dev/`), and CI workflows (`.github/workflows/`).

---

## 1. Package-by-Package Health Matrix (Baseline)

| Package / App | Compiles | Tests (Clean Clone) | Tests (Post-Build) | Critical Defects Identified |
| --- | :---: | :---: | :---: | --- |
| `@awesome-api-skills/shared-types` | PASS | PASS | PASS | `skill.schema.json` requires 10 fields that 0/125 skills provide; lacks `verificationTier` enum for honest verification tracking. |
| `@awesome-api-skills/validator` | PASS | FAIL (needs `dist`) | PASS (126 tests) | `V-004` silently fabricates missing required fields (`id`, `version`, `license`, `tags`, `sdkLanguages`, `authType`, `supportedAgents`) before calling AJV; lacks SKILL.md structure, broken-link, duplicate-edge, deprecation, security, and example-quality rules. |
| `@awesome-api-skills/registry` | PASS | FAIL (needs `dist`) | PASS | `SearchIndex` is a linear `.filter()` scan (not an inverted index as claimed); crashes if `skill.tags` or `skill.sdkLanguages` is undefined; `RemoteRegistry` is a stub. |
| `@awesome-api-skills/generator` | PASS | FAIL (needs `dist`) | PASS | Hardcoded `Ghost7802` URLs in `src/plugins/index.ts`; generated `registry/graph.json` only has 116 nodes at baseline. |
| `@awesome-api-skills/sdk` | PASS | FAIL (needs `dist`) | PASS | SemVer major check bug (`apiVersion.startsWith("1")` accepts `"10.0.0"`). |
| `@awesome-api-skills/core` | PASS | FAIL (needs `dist`) | PASS | Clean DI container, but depends on built sibling `dist/` artifacts during `npm test`. |
| `@awesome-api-skills/cli` | PASS | FAIL (needs `dist`) | PASS | Path traversal in `install`/`uninstall` (`--target`); `update` blindly fakes `lastVerified`; `create-skill` stamps `"Official"` + `lastVerified`; `search` fails multi-word queries (`"embeddings vector rag"` -> 0 results); `doctor` prints stale `Ghost7802` URL; `benchmark` lacks `iterations` bounds and only runs `V-001`; `completion` is a stub. |
| React + Vite Web App (`src/`) | PASS | N/A | N/A | **7 ESLint errors** (`App.tsx`, `KnowledgeGraphView.tsx`, `PlaygroundView.tsx`); `Navbar.tsx` links to `Ghost7802`; UI displays blanket `"Verified Skills"` and `"Verified API Benchmarks"` based on static hand-typed data. |
| Vercel API Routes (`api/`) | N/A | None | None | No HTTP method validation; `api/validate.ts` checks a tiny subset of fields and conflicts with `skill.schema.json` (expects kebab-case `name` instead of `id`). |

---

## 2. Build, Script & Workflow Defects

1. **Broken Clean-Clone Developer Experience:**
   - Root `package.json` runs `vitest run` directly in `npm test` and `node packages/cli/dist/bin.js` directly in `npm run validate:skills`, both of which fail on a fresh checkout until `npm run build:packages` is run manually.
   - **Fix:** Ensure `build:packages` runs cleanly before test/validation scripts (or guard in helper/pretest) and document exact clean-clone steps.
2. **Misleading `npm run lint` Script:**
   - Root `package.json` sets `"lint": "tsc -p tsconfig.app.json --noEmit"`, which only type-checks the frontend and never invokes `eslint.config.mjs`. Running `npx eslint packages src` reveals **7 errors** (`@typescript-eslint/no-explicit-any` and unused imports `AlertCircle`, `Database`).
   - **Fix:** Fix all 7 ESLint errors in `src/` and wire `eslint` + `tsc` properly so `npm run lint` verifies both TypeScript types and ESLint rules cleanly.
3. **Knowledge Graph & Static Data Desynchronization:**
   - `registry/graph-health.json` (100 nodes), `registry/graph-statistics.json` (101 nodes), `registry/graph.json` (116 nodes), `docs/index.html` (116 skills), and `src/data/skillsData.json` (125 skills) were regenerated at different times and never kept in sync.
   - `scripts/dev/build-react-data.js` expects every skill ID to exist in `scripts/dev/api-benchmarks-catalog.js` and mixes static estimates with parsed skill data.
   - **Fix:** Repair all broken `relatedSkills` and duplicate `relationships` across `skills/*/metadata.json`, ensure graph/data build scripts handle every skill cleanly and deterministically, and regenerate all derived registry/UI/docs/snapshot artifacts in one unified pipeline.
4. **Snapshot Test Side Effect:**
   - `scripts/dev/dogfood.ts` writes `build-health.json` into the repository root when `npm run test:snapshots` runs, polluting `git status`.
   - **Fix:** Write temporary diagnostics inside a temp or gitignored directory (or clean up properly) and ensure `.gitignore` covers transient outputs.

---

## 3. Remediation Priority Queue

1. **P0 (Security & Integrity):** Fix CLI `--target` path traversal (`install`/`uninstall`), stop `update`/`create-skill` from fabricating verification status, fix SDK SemVer check, update `SECURITY.md`, generate `package-lock.json`.
2. **P0 (Verification Rebuild):** Eliminate silent schema backfilling in `V-004`, introduce explicit 5-tier verification model (`unverified`, `schema_validated`, `documentation_checked`, `code_example_tested`, `sandbox_integration_tested`, `officially_maintained`), add structural/link/security/deprecation/example validation rules (`V-005` through `V-010`), normalize all 125 `metadata.json` files to pass strict validation honestly.
3. **P1 (Search & CLI Usability):** Implement a true inverted token index in `packages/registry/src/search/index.ts` and multi-word tokenized scoring in `packages/cli/src/commands/search.ts` so `search "embeddings vector rag"` returns accurate results.
4. **P1 (Code Quality & Brand Hygiene):** Fix all 7 ESLint errors in `src/`, replace all `Ghost7802` references with `ashish7802`, harden `api/*.ts` routes, fix clean-clone test/validate commands.
5. **P2 (Skill Expansion, Graph Sync, Benchmarks & UI Honesty):** Repair existing skill defects (broken refs, duplicates, missing examples for 15 skills, outdated models, Resend batch limit), add 16 vendor-doc-verified new skills, rebuild graph + UI data + docs + snapshots, run multi-iteration reproducible benchmarks, and update all docs/UI copy for transparency.
