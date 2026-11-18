# Benchmark Verification Report

**Audit Date:** 2026-11-18  
**Branch:** `audit/independent-verification`  
**Raw Data Artifact:** [`reports/benchmark-results.json`](./benchmark-results.json)  
**Reproduce Locally:** `npm run build:packages && npm run benchmark`

---

## 1. Test Environment & Hardware Specification

All measurements below were recorded directly by `scripts/dev/benchmark.js` using Node.js `performance.now()` on the actual repository catalog (`141` skills, `867` indexed tokens):

| Parameter | Measured Value |
| :--- | :--- |
| **Runtime** | Node.js `v22.23.2` |
| **Operating System / Arch** | `linux x64 (4.19.0-gvisor)` |
| **CPU Allocation** | `4 vCPU` (sandboxed container) |
| **System Memory** | `12 GiB RAM` |
| **Catalog Size** | `141` skills (`125` original normalized + `16` new) |
| **Strict Validation Failures** | `0` (rules `V-001` through `V-008`) |
| **Process Memory (end of suite)** | RSS `106.71 MB` / Heap Used `16.13 MB` / Heap Total `44.85 MB` |

---

## 2. Independent Verification of Prior README Performance Claims

| Prior Claim | Baseline Status | Remediated Measurement | Verdict |
| :--- | :--- | :--- | :--- |
| **"Workspace parsing around 43.6 ms"** | Single-run snapshot from `build-react-data.js` (not a reproducible multi-iteration benchmark) | Cold parse: **`11.423 ms`**; Warm parse (25 runs): **median `5.641 ms`**, p95 `9.675 ms` (full `build-react-data.js` asset build including markdown extraction & graph BFS: `~64 ms`) | **RE-MEASURED & CLARIFIED** — raw workspace JSON/Markdown parse is `5.6–11.4 ms`; full React data bundle generation is `~64 ms`. |
| **"Inverted-index search below 1 ms"** | **FALSE at baseline** — `packages/registry/src/search/index.ts` used linear `Array.prototype.filter` + `.includes()`, not an inverted index, and failed multi-word queries like `"embeddings vector rag"` (`0` hits) | Genuine `Map<token, Map<skillId, weight>>` inverted index (867 tokens, 200 queries): **median `0.359 ms`**, mean `0.342 ms`, **p95 `0.671 ms`**, max `1.165 ms` | **VERIFIED AFTER REMEDIATION** — now uses a true inverted token index and achieves `< 1 ms` at median and p95 with `8/8` accuracy. |
| **"Verified API Performance Benchmarks"** (UI per-skill P50/P99 latencies, throughput, SLA) | **MISLEADING at baseline** — `scripts/dev/api-benchmarks-catalog.js` contains static vendor-documented reference profiles, not locally executed live API load tests | Relabeled in UI (`SkillDetailModal.tsx`) and data pipeline as **Vendor Reference Specs & Local Telemetry** (clearly separating static vendor profiles from measured local parse/validation/graph telemetry) | **CLARIFIED & RELABELED** — static vendor profiles are no longer presented as live benchmark runs. |

---

## 3. Reproducible Benchmark Results (141 Skills)

| Benchmark Workload | Iterations | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Max (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Cold Workspace Parse (`skills/*`)** | 1 | 11.423 | 11.423 | 11.423 | 11.423 | 11.423 |
| **Warm Workspace Parse (`skills/*`)** | 25 | 5.029 | **5.641** | 6.703 | **9.675** | 10.147 |
| **Registry Load + Inverted Index Build** | 25 | 2.254 | **3.154** | 3.877 | **7.502** | 7.855 |
| **Inverted-Index Search (8 multi-term queries)** | 200 | 0.052 | **0.359** | 0.342 | **0.671** | 1.165 |
| **Strict Catalog Validation (`V-001`–`V-008`, all 141 skills)** | 15 | 0.963 | **1.042** | 5.274 | **2.794** | 62.536 |
| **CLI Cold Process Startup (`node bin.js version`)** | 5 | 160.313 | **169.790** | 169.597 | **172.025** | 177.631 |
| **1,000-Skill Synthetic Index Build** | 1 | 19.031 | **19.031** | 19.031 | 19.031 | 19.031 |
| **1,000-Skill Synthetic Inverted-Index Search** | 100 | 0.556 | **0.595** | 0.923 | **2.953** | 3.249 |

*Note on Strict Catalog Validation max (`62.536 ms`):* Iteration 1 compiles the Ajv JSON Schema validator; subsequent cached iterations execute in `0.96–2.79 ms` across all 141 skills.

---

## 4. Search Relevance & Accuracy Verification (`8/8` Passed)

Every test query below verifies that the expected canonical skill appears in the top 5 ranked results from `@awesome-api-skills/registry`'s `SearchEngine`:

| Query | Expected Skill (Top 5) | Result Count | Actual Top 5 | Status |
| :--- | :--- | :---: | :--- | :---: |
| `stripe` | `stripe` | 1 | `stripe` | PASS |
| `embeddings vector rag` | `qdrant` | 18 | `chromadb`, `qdrant`, `weaviate`, `cohere`, `pinecone` | PASS |
| `razorpay webhooks` | `razorpay` | 22 | `razorpay`, `linear`, `postmark`, `braintree`, `clerk` | PASS |
| `aws bedrock converse` | `aws-bedrock` | 4 | `aws-bedrock`, `aws-dynamodb`, `aws-s3`, `aws-lambda` | PASS |
| `google maps fieldmask` | `google-maps-platform` | 6 | `google-maps-platform`, `google-cloud-storage`, `google-cloud-run`, `mapbox`, `firebase` | PASS |
| `oauth2 authkit sso` | `workos` | 11 | `oauth2`, `workos`, `okta`, `auth0`, `better-auth` | PASS |
| `cloudflare r2 presigned` | `cloudflare-r2` | 5 | `cloudflare-r2`, `cloudflare-d1`, `cloudflare-workers`, `cloudflare`, `upstash-ratelimit` | PASS |
| `whatsapp webhook hmac` | `whatsapp-cloud-api` | 22 | `whatsapp-cloud-api`, `linear`, `razorpay`, `svix`, `xquik` | PASS |

---

## 5. Dogfooding & Snapshot Pipeline Timings (`scripts/dev/dogfood.ts`)

Running `npm run test:snapshots` after updating snapshots for the 141-skill catalog produced:

- **Validation (141 real skills):** `2.58 ms`
- **Validation (1,000 synthetic skills):** `10.98 ms`
- **Generation Full (141 real skills):** `18.88 ms`
- **Generation Incremental (141 real skills):** `6.97 ms`
- **Generation Full (1,000 synthetic skills):** `62.35 ms`
- **Golden Snapshot Parity:** PASS

---

## 6. Methodology & Limitations

1. **Local Microbenchmarks Only:** All timings measure local filesystem I/O, JSON/Markdown parsing, Ajv schema validation, inverted-index search, and Node.js CLI startup. They do **not** make live network calls to third-party APIs.
2. **Sandbox Variance:** Measurements were taken inside a `4 vCPU` gVisor container; bare-metal developer laptops will generally observe faster disk I/O and process spawn latencies, while CI runners may vary by ±20–40%.
3. **No Fabricated Numbers:** All values in this report are copied verbatim from `reports/benchmark-results.json` and the terminal output of `npm run test:snapshots`.
