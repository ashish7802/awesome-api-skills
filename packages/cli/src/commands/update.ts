import fs from 'fs';
import { assertSkillId } from '../skill-id.js';
import path from 'path';
import { Command } from '../interfaces.js';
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
  name: 'update',
  aliases: ['up', 'upgrade'],
  description:
    'Audit skill verification freshness without fabricating lastVerified timestamps',
  arguments: '[skill-id]',
  options: {
    'max-age-days': {
      type: 'string',
      description: 'Flag skills not verified within N days (default: 90)',
    },
  },
  examples: ['awesome-api update', 'awesome-api update stripe --max-age-days=60'],
  async execute(context) {
    const root = findRepoRoot();
    const skillsDir = path.join(root, 'skills');
    const targetSkill = context.args[0];
    if (targetSkill) assertSkillId(targetSkill);

    const parsedAge = parseInt((context.options['max-age-days'] as string) || '90', 10);
    const maxAgeDays = Number.isFinite(parsedAge) && parsedAge > 0 ? parsedAge : 90;

    if (!fs.existsSync(skillsDir)) {
      throw new Error(`Skills directory not found at ${skillsDir}`);
    }

    const skillFolders = targetSkill
      ? [targetSkill]
      : fs
          .readdirSync(skillsDir)
          .filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
          .sort();

    const nowMs = Date.now();
    const staleSkills: Array<{ id: string; lastVerified: string | null; verificationTier: string }> =
      [];
    let checkedCount = 0;

    for (const id of skillFolders) {
      const metaPath = path.join(skillsDir, id, 'metadata.json');
      if (!fs.existsSync(metaPath)) {
        staleSkills.push({ id, lastVerified: null, verificationTier: 'unverified' });
        continue;
      }
      checkedCount++;
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        const tier = String(meta.verificationTier || 'unverified');
        const lv = typeof meta.lastVerified === 'string' ? meta.lastVerified : null;
        if (!lv || tier === 'unverified') {
          staleSkills.push({ id, lastVerified: lv, verificationTier: tier });
        } else {
          const ageDays = (nowMs - Date.parse(lv)) / (1000 * 60 * 60 * 24);
          if (!Number.isFinite(ageDays) || ageDays > maxAgeDays) {
            staleSkills.push({ id, lastVerified: lv, verificationTier: tier });
          }
        }
      } catch {
        staleSkills.push({ id, lastVerified: null, verificationTier: 'invalid_json' });
      }
    }

    return {
      success: true,
      checkedCount,
      staleCount: staleSkills.length,
      maxAgeDays,
      targetSkill: targetSkill || 'all',
      staleSkills: staleSkills.slice(0, 25),
      message: `Audited ${checkedCount} skill(s): ${staleSkills.length} require manual documentation/API re-verification (timestamps are never auto-stamped).`,
    };
  },
};

export default command;

export function formatUpdateOutput(data: {
  checkedCount: number;
  staleCount: number;
  maxAgeDays: number;
  targetSkill: string;
  message: string;
}): string {
  return [
    pc.green(`✔ ${data.message}`),
    `  ${pc.bold('Target:')} ${data.targetSkill}`,
    `  ${pc.bold('Freshness Window:')} ${data.maxAgeDays} days`,
    `  ${pc.bold('Needing Verification:')} ${data.staleCount}/${data.checkedCount}`,
  ].join('\n');
}
