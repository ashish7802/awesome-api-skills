# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| v1.0.x  | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

Do **not** open a public GitHub issue for security vulnerabilities.

Please report vulnerabilities privately using GitHub Private Vulnerability Reporting:

- **Security Advisories:** https://github.com/ashish7802/awesome-api-skills/security/advisories/new

### What to Include
- Affected package, CLI command, API route, or skill directory (`skills/<id>/`)
- Reproduction steps or proof-of-concept payload
- Impact assessment (e.g., path traversal, secret exposure, prompt injection, insecure API pattern)

### Response Expectations
- Initial acknowledgement within 72 hours
- Triage and severity assessment within 7 days
- Coordinated disclosure once a fix is verified and released

## Security Controls Enforced in This Repository
- CLI `install` and `uninstall` enforce strict workspace containment on `--target` paths (no absolute paths, no `..` traversal, no symlink escape).
- Automated validator rule `V-007` scans `SKILL.md` and `examples/*` for hardcoded credentials, prompt-injection directives, and unsafe `curl | sh` shell pipes.
- `awesome-api update` never fabricates `lastVerified` timestamps; verification tiers are tracked explicitly (`unverified`, `schema_validated`, `documentation_checked`, `code_example_tested`, `sandbox_integration_tested`, `officially_maintained`).
