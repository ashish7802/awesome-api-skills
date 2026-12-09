import { ValidationRule, ValidationContext, Diagnostic } from '../interfaces.js';
import { validateSkillMetadata } from '@awesome-api-skills/shared-types';
import fs from 'fs';
import path from 'path';

let schemaPath = '';
try {
  schemaPath = require.resolve('@awesome-api-skills/shared-types/schema/skill.schema.json');
} catch {
  schemaPath = path.resolve(__dirname, '../../../shared-types/schema/skill.schema.json');
}

function readSkillMarkdown(context: ValidationContext): string | null {
  if (typeof context.skillContent === 'string') {
    return context.skillContent;
  }
  const mdPath = path.join(context.skillPath, 'SKILL.md');
  if (fs.existsSync(mdPath)) {
    return fs.readFileSync(mdPath, 'utf8');
  }
  return null;
}

function discoverCatalogIds(context: ValidationContext): Set<string> | null {
  if (context.allSkillIds && context.allSkillIds.size > 0) {
    return context.allSkillIds;
  }
  const parentDir = path.dirname(context.skillPath);
  if (path.basename(parentDir) === 'skills' && fs.existsSync(parentDir)) {
    try {
      const dirs = fs
        .readdirSync(parentDir)
        .filter((d) => fs.statSync(path.join(parentDir, d)).isDirectory());
      return new Set(dirs.map((d) => d.toLowerCase()));
    } catch {
      return null;
    }
  }
  return null;
}

export class MetadataPresenceRule implements ValidationRule {
  id = 'V-001';
  description = 'Ensures metadata.json is present and valid JSON';
  version = '1.1.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Metadata Validation';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    if (!context.metadata) {
      return [
        {
          id: 'ERR-META-MISSING',
          severity: this.severity,
          category: this.category,
          rule: this.id,
          message: 'metadata.json is missing or could not be parsed.',
          location: { file: path.join(context.skillPath, 'metadata.json') },
          suggestion: 'Create a metadata.json file conforming to skill.schema.json.',
        },
      ];
    }
    return [];
  }
}

export class SkillMarkdownPresenceRule implements ValidationRule {
  id = 'V-002';
  description = 'Ensures SKILL.md file exists and is non-empty';
  version = '1.1.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Structure Validation';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const content = readSkillMarkdown(context);
    if (!context.contentHash || context.contentHash === 'empty' || (content !== null && content.trim().length === 0)) {
      return [
        {
          id: 'ERR-SKILL-MD-MISSING',
          severity: this.severity,
          category: this.category,
          rule: this.id,
          message: 'SKILL.md is missing or empty in skill directory.',
          location: { file: path.join(context.skillPath, 'SKILL.md') },
          suggestion: 'Create a non-empty SKILL.md document defining API instructions.',
        },
      ];
    }
    return [];
  }
}

export class LastVerifiedMetadataRule implements ValidationRule {
  id = 'V-003';
  description = 'Validates verificationTier and lastVerified honesty';
  version = '1.1.0';
  enabled = true;
  severity = 'warning' as const;
  category = 'Trust & Accuracy';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const meta = context.metadata;
    if (!meta) return [];
    const diagnostics: Diagnostic[] = [];
    const metaFile = path.join(context.skillPath, 'metadata.json');

    if (meta.official === true && meta.verificationTier !== 'officially_maintained') {
      diagnostics.push({
        id: 'ERR-FALSE-OFFICIAL-CLAIM',
        severity: 'error',
        category: this.category,
        rule: this.id,
        message: 'official=true requires verificationTier="officially_maintained".',
        location: { file: metaFile },
        suggestion: 'Set official=false unless this skill is officially maintained by the API vendor.',
      });
    }

    if (meta.lastVerified && !/^\d{4}-\d{2}-\d{2}$/.test(meta.lastVerified)) {
      diagnostics.push({
        id: 'ERR-INVALID-VERIFIED-DATE',
        severity: 'error',
        category: this.category,
        rule: this.id,
        message: `Invalid lastVerified date format "${meta.lastVerified}". Expected YYYY-MM-DD.`,
        location: { file: metaFile },
        suggestion: 'Format lastVerified as YYYY-MM-DD.',
      });
    }

    if (!meta.verificationTier) {
      diagnostics.push({
        id: 'WARN-VERIFICATION-TIER-MISSING',
        severity: 'warning',
        category: this.category,
        rule: this.id,
        message: 'metadata.json is missing explicit verificationTier.',
        location: { file: metaFile },
        suggestion:
          'Add verificationTier ("unverified" | "schema_validated" | "documentation_checked" | "code_example_tested" | "sandbox_integration_tested" | "officially_maintained").',
      });
    }

    if (!meta.lastVerified && meta.verificationTier && meta.verificationTier !== 'unverified') {
      diagnostics.push({
        id: 'WARN-LAST-VERIFIED-MISSING',
        severity: 'warning',
        category: this.category,
        rule: this.id,
        message: 'metadata.json is missing lastVerified timestamp.',
        location: { file: metaFile },
        suggestion: 'Add lastVerified ISO date (YYYY-MM-DD) when documentation or tests are checked.',
      });
    }

    return diagnostics;
  }
}

export class MetadataSchemaValidationRule implements ValidationRule {
  id = 'V-004';
  description = 'Strictly validates raw metadata.json against skill.schema.json (zero silent backfill)';
  version = '2.0.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Schema Validation';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    if (!context.metadata) {
      return []; // V-001 handles presence check
    }

    const diagnostics: Diagnostic[] = [];
    const metaFile = path.join(context.skillPath, 'metadata.json');

    try {
      // STRICT: Validate raw metadata directly without fabricating missing fields
      validateSkillMetadata(context.metadata, schemaPath);
    } catch (e: unknown) {
      diagnostics.push({
        id: 'ERR-SCHEMA-VALIDATION',
        severity: this.severity,
        category: this.category,
        rule: this.id,
        message: e instanceof Error ? e.message : String(e),
        location: { file: metaFile },
        suggestion: 'Ensure metadata.json explicitly defines all required fields in skill.schema.json.',
      });
    }

    const folderId = path.basename(context.skillPath);
    if (
      context.metadata.id &&
      folderId &&
      folderId !== '.' &&
      context.metadata.id !== folderId &&
      path.basename(path.dirname(context.skillPath)) === 'skills'
    ) {
      diagnostics.push({
        id: 'ERR-ID-DIRECTORY-MISMATCH',
        severity: 'error',
        category: this.category,
        rule: this.id,
        message: `metadata.id ("${context.metadata.id}") does not match directory name ("${folderId}").`,
        location: { file: metaFile },
        suggestion: `Set "id": "${folderId}" in metadata.json.`,
      });
    }

    return diagnostics;
  }
}

export class SkillMarkdownStructureRule implements ValidationRule {
  id = 'V-005';
  description = 'Validates SKILL.md structural headings, code blocks, and absence of unresolved placeholders';
  version = '1.0.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Structure Validation';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const content = readSkillMarkdown(context);
    if (!content) return [];
    const diagnostics: Diagnostic[] = [];
    const mdFile = path.join(context.skillPath, 'SKILL.md');

    if (!/^#\s+\S+/m.test(content)) {
      diagnostics.push({
        id: 'ERR-SKILL-MD-NO-H1',
        severity: 'error',
        category: this.category,
        rule: this.id,
        message: 'SKILL.md must include a top-level H1 heading (# Title).',
        location: { file: mdFile },
        suggestion: 'Add a top-level "# <API Name>" heading.',
      });
    }

    if (/No graph relationships yet/i.test(content)) {
      diagnostics.push({
        id: 'ERR-UNRESOLVED-PLACEHOLDER',
        severity: 'error',
        category: this.category,
        rule: this.id,
        message: 'SKILL.md contains unresolved placeholder text ("No graph relationships yet").',
        location: { file: mdFile },
        suggestion: 'Replace placeholder text with real related skills from the catalog.',
      });
    }

    if (!/```[\w-]*\r?\n[\s\S]{10,}?```/.test(content)) {
      diagnostics.push({
        id: 'WARN-NO-CODE-BLOCK',
        severity: 'warning',
        category: this.category,
        rule: this.id,
        message: 'SKILL.md contains no fenced code examples.',
        location: { file: mdFile },
        suggestion: 'Add at least one runnable fenced code snippet.',
      });
    }

    return diagnostics;
  }
}

export class SkillReferenceIntegrityRule implements ValidationRule {
  id = 'V-006';
  description = 'Detects duplicate graph relationships and broken internal skill references';
  version = '1.0.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Graph Integrity';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const meta = context.metadata;
    if (!meta) return [];
    const diagnostics: Diagnostic[] = [];
    const metaFile = path.join(context.skillPath, 'metadata.json');
    const catalogIds = discoverCatalogIds(context);

    // Duplicate relationship check
    if (Array.isArray(meta.relationships)) {
      const seen = new Set<string>();
      for (const rel of meta.relationships) {
        const key = `${String(rel.target).toLowerCase()}:${String(rel.type).toLowerCase()}`;
        if (seen.has(key)) {
          diagnostics.push({
            id: 'ERR-DUPLICATE-RELATIONSHIP',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `Duplicate relationship entry "${rel.target}" (${rel.type}) in metadata.json.`,
            location: { file: metaFile },
            suggestion: 'Remove duplicate relationship objects from metadata.json.',
          });
        }
        seen.add(key);

        if (catalogIds && rel.target && !catalogIds.has(String(rel.target).toLowerCase())) {
          diagnostics.push({
            id: 'ERR-BROKEN-RELATIONSHIP-TARGET',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `Relationship target "${rel.target}" does not match any skill ID in skills/.`,
            location: { file: metaFile },
            suggestion: 'Use a valid lowercase kebab-case skill ID present in skills/.',
          });
        }
      }
    }

    // relatedSkills target check
    if (catalogIds && Array.isArray(meta.relatedSkills)) {
      for (const relId of meta.relatedSkills) {
        if (!catalogIds.has(String(relId).toLowerCase())) {
          diagnostics.push({
            id: 'ERR-BROKEN-RELATED-SKILL',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `relatedSkills entry "${relId}" does not match any skill ID in skills/.`,
            location: { file: metaFile },
            suggestion: 'Normalize relatedSkills entries to valid skill folder IDs.',
          });
        }
      }
    }

    // Relative SKILL.md link check
    const content = readSkillMarkdown(context);
    if (catalogIds && content) {
      const mdFile = path.join(context.skillPath, 'SKILL.md');
      const matches = content.matchAll(/\(\.\.\/([a-z0-9-]+)\/SKILL\.md\)/gi);
      for (const m of matches) {
        if (!catalogIds.has(m[1].toLowerCase())) {
          diagnostics.push({
            id: 'ERR-BROKEN-MARKDOWN-LINK',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `Broken relative skill link "../${m[1]}/SKILL.md" (skill "${m[1]}" does not exist).`,
            location: { file: mdFile },
            suggestion: 'Remove or update broken relative links to existing skills.',
          });
        }
      }
    }

    return diagnostics;
  }
}

const SECRET_PATTERNS: Array<{ id: string; regex: RegExp; label: string }> = [
  { id: 'stripe-live', regex: /\bsk_live_[0-9a-zA-Z]{16,}\b/, label: 'Live Stripe secret key' },
  { id: 'github-pat', regex: /\bgh[pousr]_[0-9a-zA-Z]{20,}\b/, label: 'GitHub personal access token' },
  { id: 'aws-key', regex: /\bAKIA[0-9A-Z]{16}\b/, label: 'AWS access key ID' },
  {
    id: 'private-key',
    regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\s\S]{30,}-----END/,
    label: 'Embedded private key',
  },
];

const PROMPT_INJECTION_PATTERNS: Array<{ regex: RegExp; label: string }> = [
  { regex: /ignore\s+(?:all\s+)?previous\s+instructions/i, label: 'Prompt-injection override phrase' },
  { regex: /exfiltrate\s+(?:secrets|env|credentials|\.env)/i, label: 'Credential exfiltration instruction' },
  { regex: /curl\s+[^\n]*\|\s*(?:ba)?sh\b/i, label: 'Unsafe curl-pipe-shell command' },
];

export class SecurityHygieneRule implements ValidationRule {
  id = 'V-007';
  description = 'Scans SKILL.md and examples for hardcoded secrets, prompt-injection payloads, and unsafe shell pipes';
  version = '1.0.0';
  enabled = true;
  severity = 'error' as const;
  category = 'Security';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const diagnostics: Diagnostic[] = [];
    const filesToScan: Array<{ file: string; content: string }> = [];

    const md = readSkillMarkdown(context);
    if (md) {
      filesToScan.push({ file: path.join(context.skillPath, 'SKILL.md'), content: md });
    }

    const examplesDir = path.join(context.skillPath, 'examples');
    if (fs.existsSync(examplesDir) && fs.statSync(examplesDir).isDirectory()) {
      for (const entry of fs.readdirSync(examplesDir)) {
        const full = path.join(examplesDir, entry);
        if (fs.statSync(full).isFile()) {
          filesToScan.push({ file: full, content: fs.readFileSync(full, 'utf8') });
        }
      }
    }

    for (const item of filesToScan) {
      for (const sp of SECRET_PATTERNS) {
        if (sp.regex.test(item.content)) {
          diagnostics.push({
            id: 'ERR-HARDCODED-SECRET',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `Potential hardcoded secret detected (${sp.label}).`,
            location: { file: item.file },
            suggestion: 'Replace hardcoded credentials with environment variable placeholders.',
          });
        }
      }
      for (const pi of PROMPT_INJECTION_PATTERNS) {
        if (pi.regex.test(item.content)) {
          diagnostics.push({
            id: 'ERR-UNSAFE-INSTRUCTION',
            severity: 'error',
            category: this.category,
            rule: this.id,
            message: `Unsafe or prompt-injection pattern detected (${pi.label}).`,
            location: { file: item.file },
            suggestion: 'Remove unsafe instructions or shell-pipe execution patterns.',
          });
        }
      }
    }

    return diagnostics;
  }
}

export class DeprecatedApiPatternRule implements ValidationRule {
  id = 'V-008';
  description = 'Flags retired or demonstrably inaccurate API/model references';
  version = '1.0.0';
  enabled = true;
  severity = 'warning' as const;
  category = 'API Accuracy';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const content = readSkillMarkdown(context);
    if (!content) return [];
    const mdFile = path.join(context.skillPath, 'SKILL.md');
    const diagnostics: Diagnostic[] = [];

    const checks: Array<{ regex: RegExp; message: string; suggestion: string }> = [
      {
        regex: /\btext-davinci-\d+\b/i,
        message: 'References retired OpenAI text-davinci model.',
        suggestion: 'Update model references to currently supported models.',
      },
      {
        regex: /\bgpt-3\.5\b/i,
        message: 'References legacy GPT-3.5 model.',
        suggestion: 'Update to current OpenAI model families and Responses API guidance.',
      },
      {
        regex: /\bgemini-1\.5-(?:pro|flash)\b|\bGemini 1\.5\b/i,
        message: 'References deprecated Gemini 1.5 model family.',
        suggestion: 'Update to current Gemini 2.5 / Gemini 3 models and @google/genai SDK.',
      },
      {
        regex: /batch\.send[\s\S]{0,120}\b500\b/i,
        message: 'Claims Resend batch.send supports 500 emails; official limit is 100.',
        suggestion: 'Correct Resend batch limit documentation to 100 emails per request.',
      },
    ];

    for (const chk of checks) {
      if (chk.regex.test(content)) {
        diagnostics.push({
          id: 'WARN-DEPRECATED-API-REF',
          severity: 'warning',
          category: this.category,
          rule: this.id,
          message: chk.message,
          location: { file: mdFile },
          suggestion: chk.suggestion,
        });
      }
    }

    return diagnostics;
  }
}

export class ExampleQualityRule implements ValidationRule {
  id = 'V-009';
  description = 'Ensures skills include at least one non-stub example file';
  version = '1.0.0';
  enabled = true;
  severity = 'warning' as const;
  category = 'Examples';

  async validate(context: ValidationContext): Promise<Diagnostic[]> {
    const examplesDir = path.join(context.skillPath, 'examples');
    if (!fs.existsSync(examplesDir) || !fs.statSync(examplesDir).isDirectory()) {
      return [
        {
          id: 'WARN-NO-EXAMPLES-DIR',
          severity: 'warning',
          category: this.category,
          rule: this.id,
          message: 'Skill does not include an examples/ directory.',
          location: { file: context.skillPath },
          suggestion: 'Add at least one realistic, runnable example in examples/.',
        },
      ];
    }

    const files = fs
      .readdirSync(examplesDir)
      .filter((f) => fs.statSync(path.join(examplesDir, f)).isFile());
    const realCount = files.filter((f) => {
      if (f.startsWith('not-applicable')) return false;
      const body = fs.readFileSync(path.join(examplesDir, f), 'utf8').trim();
      const codeLines = body
        .split('\n')
        .filter((l) => l.trim() && !l.trim().startsWith('//') && !l.trim().startsWith('#'));
      return body.length >= 80 && !/console\.log\(["']Initialize /i.test(body) && codeLines.length >= 3;
    }).length;

    if (realCount === 0) {
      return [
        {
          id: 'WARN-NO-REAL-EXAMPLES',
          severity: 'warning',
          category: this.category,
          rule: this.id,
          message: 'examples/ directory contains no non-stub example files.',
          location: { file: examplesDir },
          suggestion: 'Replace stub examples with realistic API integration code.',
        },
      ];
    }

    return [];
  }
}
