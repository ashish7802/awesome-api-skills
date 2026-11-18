# Awesome API Skills CLI Reference

Run the CLI locally after building workspace packages (`npm run build:packages`):

```bash
node packages/cli/dist/bin.js <command> [options]
```

**Global Options:** `--json` (machine-readable JSON output), `--verbose`, `--quiet`, `--help`.

---

## Core Commands

### 1. `search <query>`

Performs multi-term tokenized search across the inverted token index (`id`, `name`, `description`, `categories`, `tags`, `sdkLanguages`).

```bash
node packages/cli/dist/bin.js search "embeddings vector rag"
node packages/cli/dist/bin.js search stripe --json
```

**Example JSON Output:**

```json
{
  "success": true,
  "summary": "search completed",
  "data": {
    "query": "stripe",
    "count": 1,
    "results": [
      {
        "id": "stripe",
        "name": "stripe",
        "categories": ["Payments", "Commerce"],
        "path": "skills/stripe/SKILL.md",
        "score": 1
      }
    ],
    "next": "Open skills/stripe/SKILL.md or run: npm run dev → /skills/stripe"
  }
}
```

---

### 2. `validate`

Runs strict validation rules `V-001` through `V-009` across all `141` skills in `skills/` (zero silent schema backfilling, broken reference detection, security hygiene scanning, deprecation checks, and example quality warnings).

```bash
npm run validate:skills
node packages/cli/dist/bin.js validate --json
```

- Exits with code `0` when there are `0` error-severity diagnostics (`V-001`–`V-008`).
- Exits with non-zero code on any schema, structure, reference integrity, or security error.

---

### 3. `doctor`

Checks Node.js runtime, local `skills/` directory availability, and configured registry state.

```bash
node packages/cli/dist/bin.js doctor
node packages/cli/dist/bin.js doctor --json
```

---

### 4. `install <skill-id>` & `uninstall <skill-id>`

Copies or removes a skill inside a safe workspace-relative target directory (default: `.skills/`).

```bash
node packages/cli/dist/bin.js install openai-responses --target .cursor/skills
node packages/cli/dist/bin.js uninstall openai-responses --target .cursor/skills
```

**Security Guard:** Both commands enforce `resolveSafeTargetDir()` — absolute paths, `..` traversal segments, null bytes, and symlinks resolving outside the workspace root are strictly rejected.

---

### 5. `update [--max-age-days <N>]`

Read-only freshness audit command. Reports skills whose `lastVerified` date is missing or older than `--max-age-days` (default `90`) without mutating or fabricating verification timestamps.

```bash
node packages/cli/dist/bin.js update --max-age-days 90
```

---

### 6. `create-skill <skill-id>`

Scaffolds a new skill directory under `skills/<skill-id>/` with honest default metadata (`official: false`, `verified: false`, `verificationTier: "unverified"`).

```bash
node packages/cli/dist/bin.js create-skill my-new-api
```

---

### 7. `benchmark [--iterations <N>]`

Runs bounded local validation benchmarks (`--iterations` clamped to `[1, 1000]`) and reports median and p95 timings. For the full reproducible multi-workload benchmark suite (including inverted-index search, 1,000-skill scalability, and CLI startup), run:

```bash
npm run benchmark
```
