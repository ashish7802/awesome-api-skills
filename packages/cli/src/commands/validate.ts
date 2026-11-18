import fs from 'fs';
import path from 'path';
import { Command } from '../interfaces.js';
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
  ExampleQualityRule,
  ValidationContext,
  Diagnostic,
} from '@awesome-api-skills/validator';
import { SkillMetadata } from '@awesome-api-skills/shared-types';
import pc from 'picocolors';

function findRepoRoot(): string {
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, 'skills'))) return dir;
    dir = path.dirname(dir);
  }
  return process.cwd();
}

const command: Command = {
  name: 'validate',
  aliases: ['v'],
  description:
    'Strictly validates skills against JSON Schema, SKILL.md structure, graph links, and security rules',
  arguments: '[skill-id]',
  options: {},
  examples: ['awesome-api validate', 'awesome-api validate stripe'],
  async execute(context) {
    const root = findRepoRoot();
    const skillsDir = path.join(root, 'skills');
    const targetId = context.args[0];

    if (!fs.existsSync(skillsDir)) {
      return {
        valid: false,
        totalSkills: 0,
        diagnosticsCount: 1,
        errorCount: 1,
        warningCount: 0,
        message: 'No skills/ directory found in current workspace',
        results: [],
      };
    }

    const allDirs = fs
      .readdirSync(skillsDir)
      .filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
      .sort();
    const allSkillIds = new Set(allDirs.map((d) => d.toLowerCase()));
    const skillFolders = allDirs.filter((f) => !targetId || f === targetId);

    if (skillFolders.length === 0) {
      throw new Error(targetId ? `Unknown skill: ${targetId}` : 'No skills found in workspace');
    }

    const engine = new ValidatorEngine();
    engine.registerRule(new MetadataPresenceRule());
    engine.registerRule(new SkillMarkdownPresenceRule());
    engine.registerRule(new LastVerifiedMetadataRule());
    engine.registerRule(new MetadataSchemaValidationRule());
    engine.registerRule(new SkillMarkdownStructureRule());
    engine.registerRule(new SkillReferenceIntegrityRule());
    engine.registerRule(new SecurityHygieneRule());
    engine.registerRule(new DeprecatedApiPatternRule());
    engine.registerRule(new ExampleQualityRule());

    const contexts: ValidationContext[] = skillFolders.map((id) => {
      const dirPath = path.join(skillsDir, id);
      const metaPath = path.join(dirPath, 'metadata.json');
      const skillPath = path.join(dirPath, 'SKILL.md');

      let metadata: SkillMetadata | undefined = undefined;
      if (fs.existsSync(metaPath)) {
        try {
          metadata = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        } catch {
          metadata = undefined;
        }
      }

      const skillContent = fs.existsSync(skillPath) ? fs.readFileSync(skillPath, 'utf8') : undefined;
      return {
        skillPath: dirPath,
        contentHash: skillContent && skillContent.trim().length > 0 ? 'present' : 'empty',
        metadata,
        skillContent,
        allSkillIds,
      };
    });

    const results = await engine.validateAll(contexts);
    const isValid = results.every((r) => r.isValid);
    const allDiagnostics = results.flatMap((r) => r.diagnostics);
    const errorCount = allDiagnostics.filter(
      (d) => d.severity === 'error' || d.severity === 'critical',
    ).length;
    const warningCount = allDiagnostics.filter((d) => d.severity === 'warning').length;

    return {
      valid: isValid,
      totalSkills: skillFolders.length,
      diagnosticsCount: allDiagnostics.length,
      errorCount,
      warningCount,
      results: results.map((r) => ({
        skillId: r.skillId,
        isValid: r.isValid,
        diagnostics: r.diagnostics,
      })),
    };
  },
};

export default command;

export function formatValidateOutput(data: {
  valid: boolean;
  totalSkills: number;
  diagnosticsCount: number;
  errorCount?: number;
  warningCount?: number;
  results: Array<{ skillId: string; isValid: boolean; diagnostics: Diagnostic[] }>;
}): string {
  const icon = data.valid ? pc.green('✔') : pc.red('✖');
  const lines = [
    `${icon} ${pc.bold('Strict Skill Validation')} — ${data.totalSkills} skills checked (${data.errorCount ?? 0} errors, ${data.warningCount ?? 0} warnings)`,
  ];

  if (data.diagnosticsCount === 0) {
    lines.push(pc.green('  All skill files pass strict schema, structure, reference, and security rules.'));
  } else {
    data.results
      .filter((r) => !r.isValid || r.diagnostics.length > 0)
      .forEach((r) => {
        lines.push(`\n  ${pc.bold(r.skillId)}:`);
        r.diagnostics.forEach((d) => {
          const color = d.severity === 'error' || d.severity === 'critical' ? pc.red('•') : pc.yellow('•');
          lines.push(`    ${color} [${d.rule}/${d.id}] ${d.message}`);
        });
      });
  }

  return lines.join('\n');
}
