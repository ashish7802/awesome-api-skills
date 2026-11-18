import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import {
  ValidatorEngine,
  MetadataPresenceRule,
  SkillMarkdownPresenceRule,
  LastVerifiedMetadataRule,
  MetadataSchemaValidationRule,
  SkillMarkdownStructureRule,
  SkillReferenceIntegrityRule,
  SecurityHygieneRule,
  DeprecatedApiPatternRule,
} from '../src/index.js';

const root = resolve(__dirname, '../../../skills');
const ids = readdirSync(root)
  .filter((id) => statSync(join(root, id)).isDirectory())
  .sort();
const allSkillIds = new Set(ids.map((id) => id.toLowerCase()));

const engine = new ValidatorEngine();
engine.registerRule(new MetadataPresenceRule());
engine.registerRule(new SkillMarkdownPresenceRule());
engine.registerRule(new LastVerifiedMetadataRule());
engine.registerRule(new MetadataSchemaValidationRule());
engine.registerRule(new SkillMarkdownStructureRule());
engine.registerRule(new SkillReferenceIntegrityRule());
engine.registerRule(new SecurityHygieneRule());
engine.registerRule(new DeprecatedApiPatternRule());

describe('Repository skill catalog (strict validation without backfill)', () => {
  it.each(ids)(
    '%s passes strict schema, structure, reference integrity, security, and deprecation checks',
    async (id) => {
      const skillPath = join(root, id);
      const metadata = JSON.parse(readFileSync(join(skillPath, 'metadata.json'), 'utf8'));
      const skillContent = readFileSync(join(skillPath, 'SKILL.md'), 'utf8');
      expect(skillContent.trim().length).toBeGreaterThan(0);

      const result = await engine.validateSkill({
        skillPath,
        metadata,
        skillContent,
        contentHash: 'present',
        allSkillIds,
      });

      const errors = result.diagnostics.filter(
        (d) => d.severity === 'error' || d.severity === 'critical',
      );
      expect(errors).toEqual([]);
      expect(result.isValid).toBe(true);
    },
  );
});
