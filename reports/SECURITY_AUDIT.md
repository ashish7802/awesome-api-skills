# Security Audit Report

**Audit Date:** 2026-11-18  
**Baseline Commit:** `9cd7e3130e35e3fc078786e6328be56107b3a505`  
**Scope:** All 7 workspace packages (`packages/*`), React frontend (`src/`), Vercel API routes (`api/`), build scripts (`scripts/dev/`), all 125 `skills/*/` directories, CI workflows (`.github/workflows/*`), and npm dependency tree.

---

## Executive Summary

- **High-Severity Findings:** 1 (Arbitrary Path Traversal & Recursive Directory Deletion in CLI `uninstall` / Arbitrary Write in `install`)
- **Medium-Severity Findings:** 4 (Blind Verification Date Spoofing in `update`, False Official/Verified Stamping in `create-skill`, Invalid Security Contact Domain in `SECURITY.md`, SemVer Major Validation Bypass in SDK)
- **Low-Severity / Hygiene Findings:** 4 (Missing `package-lock.json` breaking `npm audit`/`npm ci`, Unvalidated HTTP Method/Body Types in `/api/validate`, Unvalidated `iterations` in CLI `benchmark`, Stale `Ghost7802` URLs)
- **Clean Areas Verified:**
  - **Dependency Supply Chain (`npm audit`):** **0 vulnerabilities** across 399 resolved dependencies (36 prod, 364 dev, 82 optional) audited via isolated lockfile generation.
  - **Hardcoded Secrets / Credentials:** **0 real secrets** detected across all 125 skills, `packages/`, `src/`, `api/`, and `scripts/` (only placeholder tokens such as `sk_test_...`, `your_api_key_here`).
  - **Prompt Injection in `skills/*/SKILL.md`:** **0 malicious prompt-injection payloads** found across all 125 skill files (a single pattern match in `skills/eslint/SKILL.md` was verified to be defensive documentation advising *against* `eval()`).

---

## Detailed Findings

### [HIGH-01] Arbitrary Path Traversal & Recursive Deletion in CLI (`uninstall` & `install`)
- **Location:** `packages/cli/src/commands/uninstall.ts:21-28`, `packages/cli/src/commands/install.ts:37-42`
- **Root Cause:** Although `skillId` is validated by `assertSkillId()`, the `--target` CLI option is NOT validated or constrained to the workspace directory:
  ```ts
  const targetArg = (context.options.target as string) || '.claude/skills';
  const destDir = path.resolve(process.cwd(), targetArg, skillId);
  fs.rmSync(destDir, { recursive: true, force: true });
  ```
- **Exploit Scenario:** Passing `--target=../../..` or an absolute path such as `--target=/etc` or `--target=/tmp/important` causes `uninstall` to recursively delete arbitrary directories outside the current workspace (and `install` to write files to arbitrary locations).
- **Remediation:** Add `resolveSafeTargetDir(baseDir, targetArg, skillId)` in `packages/cli/src/skill-id.ts` that rejects absolute paths, rejects `..` traversal escaping `baseDir`, verifies `path.relative(resolvedBase, destDir)` does not start with `..` or `path.isAbsolute`, and rejects symlinks escaping the workspace boundary. Add automated regression tests in `packages/cli/tests/security.test.ts`.

### [MED-01] Blind Verification Timestamp Fabrication (`awesome-api update`)
- **Location:** `packages/cli/src/commands/update.ts:40-52`
- **Root Cause:** Running `awesome-api update` iterates through every `skills/*/metadata.json` and overwrites `meta.lastVerified = today` without running any validation, schema check, or API verification.
- **Security / Trust Impact:** Destroys auditability and creates false freshness claims across the entire skill catalog.
- **Remediation:** Refactor `update` so it never fabricates `lastVerified` timestamps; instead, run strict validation and report skills whose `lastVerified` date is missing or older than a configurable staleness threshold (e.g. 90 days) without mutating trust metadata.

### [MED-02] False "Official" & Verified Metadata Stamping (`awesome-api create-skill`)
- **Location:** `packages/cli/src/commands/create-skill.ts:54, 62`
- **Root Cause:** Scaffolds new unverified templates with `description: "Official SKILL.md context file..."` and `lastVerified: today`.
- **Security / Trust Impact:** Misleads users and downstream AI agents into trusting unreviewed templates as official vendor documentation.
- **Remediation:** Change description to `"Community SKILL.md integration guide for ..."`, set `official: false`, `verified: false`, `verificationTier: "unverified"`, and omit `lastVerified` until reviewed.

### [MED-03] Unreachable Security Reporting Email in `SECURITY.md`
- **Location:** `SECURITY.md:12`
- **Root Cause:** Instructs vulnerability reporters to email `security@awesome.api`, where `.api` is not a valid IANA TLD.
- **Impact:** Security researchers cannot responsibly disclose vulnerabilities.
- **Remediation:** Direct reporters to GitHub Private Vulnerability Reporting (`https://github.com/ashish7802/awesome-api-skills/security/advisories/new`) with clear disclosure SLAs.

### [MED-04] SemVer Major Compatibility Bypass in SDK
- **Location:** `packages/sdk/src/index.ts:55-58`
- **Root Cause:** `return apiVersion.startsWith(MIN_SUPPORTED_VERSION.split('.')[0]);` evaluates `"10.0.0".startsWith("1")` as `true`, allowing incompatible major plugin versions to load.
- **Remediation:** Parse strict SemVer (`^(\d+)\.(\d+)\.(\d+)`) and compare numeric major/minor/patch components.

### [LOW-01] Missing `package-lock.json` Blocks Deterministic Installs & `npm audit`
- **Location:** Repository root
- **Impact:** `npm ci` and `npm audit` fail out of the box, weakening CI/local supply-chain verification.
- **Remediation:** Generate and commit `package-lock.json` via `npm install --package-lock-only --ignore-scripts` and verify `npm audit` passes cleanly.

### [LOW-02] Missing Input & HTTP Method Guards in Vercel API Routes
- **Location:** `api/validate.ts`, `api/search.ts`, `api/skills.ts`
- **Impact:** `/api/validate` accepts arbitrary methods and non-object `req.body` without rejecting malformed payloads; `/api/search` lacks query-length bounds.
- **Remediation:** Enforce `POST` on `/api/validate` and `GET` on `/api/skills` & `/api/search`, validate object payload types, cap query length, and use strict schema checks.

### [LOW-03] Unchecked `iterations` Argument in CLI `benchmark`
- **Location:** `packages/cli/src/commands/benchmark.ts:26`
- **Impact:** `--iterations=abc` or `--iterations=-5` produces `NaN`/`Infinity` results or excessive loops (`--iterations=99999999`).
- **Remediation:** Clamp and validate `iterations` as an integer in `[1, 1000]`.

### [LOW-04] Skill-Level Security Coverage Gaps
- **Observation:** Across the 125 baseline skills, 92 omit an explicit `## Authentication` heading, 100 omit rate-limit/abuse guidance, and 24 omit explicit security sections. Webhook-centric skills need raw-body HMAC verification with constant-time comparison (`crypto.timingSafeEqual`).
- **Remediation:** Add security validation rule `V-009` in `@awesome-api-skills/validator` to scan every `SKILL.md` and example for hardcoded secrets, unsafe shell/prompt-injection directives, and missing credential hygiene; ensure all newly added skills include explicit Authentication, Webhook Signature/Security, and Rate Limit sections.
