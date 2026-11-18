import fs from 'fs';
import path from 'path';
import { Command } from '../interfaces.js';
import {
  ValidatorEngine,
  MetadataPresenceRule,
  SkillMarkdownPresenceRule,
  MetadataSchemaValidationRule,
  SkillMarkdownStructureRule,
} from '@awesome-api-skills/validator';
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
  name: 'benchmark',
  aliases: ['bench'],
  description: 'Run reproducible validation performance benchmarks across the skill catalog',
  arguments: '',
  options: {
    iterations: {
      type: 'string',
      description: 'Number of benchmark iterations (1-1000, default 10)',
    },
  },
  examples: ['awesome-api benchmark', 'awesome-api benchmark --iterations=25'],
  async execute(context) {
    const rawIter = (context.options.iterations as string) || '10';
    const parsed = parseInt(rawIter, 10);
    if (!Number.isFinite(parsed) || parsed < 1 || parsed > 1000) {
      throw new Error('Option --iterations must be an integer between 1 and 1000.');
    }
    const iterations = parsed;

    const root = findRepoRoot();
    const skillsDir = path.join(root, 'skills');

    const skillFolders = fs.existsSync(skillsDir)
      ? fs.readdirSync(skillsDir).filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
      : [];

    const engine = new ValidatorEngine();
    engine.registerRule(new MetadataPresenceRule());
    engine.registerRule(new SkillMarkdownPresenceRule());
    engine.registerRule(new MetadataSchemaValidationRule());
    engine.registerRule(new SkillMarkdownStructureRule());

    const contexts = skillFolders.map((id) => {
      const dir = path.join(skillsDir, id);
      const metaPath = path.join(dir, 'metadata.json');
      const mdPath = path.join(dir, 'SKILL.md');
      return {
        skillPath: dir,
        contentHash: fs.existsSync(mdPath) ? 'present' : 'empty',
        skillContent: fs.existsSync(mdPath) ? fs.readFileSync(mdPath, 'utf8') : undefined,
        metadata: fs.existsSync(metaPath)
          ? JSON.parse(fs.readFileSync(metaPath, 'utf8'))
          : undefined,
      };
    });

    const perIterationMs: number[] = [];
    const totalStart = performance.now();
    for (let i = 0; i < iterations; i++) {
      const iterStart = performance.now();
      await engine.validateAll(contexts);
      perIterationMs.push(performance.now() - iterStart);
    }
    const totalMs = performance.now() - totalStart;
    const sorted = [...perIterationMs].sort((a, b) => a - b);
    const medianMs = sorted[Math.floor(sorted.length / 2)] || 0;
    const p95Ms = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] || 0;
    const avgPerIterationMs = (totalMs / iterations).toFixed(2);
    const opsPerSecond = totalMs > 0 ? Math.round((iterations / totalMs) * 1000) : 0;

    return {
      iterations,
      totalSkills: skillFolders.length,
      totalDurationMs: Number(totalMs.toFixed(2)),
      avgPerIterationMs,
      medianMs: Number(medianMs.toFixed(2)),
      p95Ms: Number(p95Ms.toFixed(2)),
      opsPerSecond,
      message: `Completed ${iterations} strict validation iterations across ${skillFolders.length} skills in ${totalMs.toFixed(1)}ms (median ${medianMs.toFixed(2)}ms, p95 ${p95Ms.toFixed(2)}ms)`,
    };
  },
};

export default command;

export function formatBenchmarkOutput(data: {
  iterations: number;
  totalSkills: number;
  totalDurationMs: number;
  avgPerIterationMs: string;
  medianMs?: number;
  p95Ms?: number;
  opsPerSecond: number;
  message: string;
}): string {
  return [
    pc.bold('Performance Benchmark Results:'),
    `  ${pc.green('✔')} ${data.message}`,
    `  ${pc.bold('Skills Tested:')} ${data.totalSkills}`,
    `  ${pc.bold('Avg / Median / p95:')} ${data.avgPerIterationMs}ms / ${data.medianMs ?? '-'}ms / ${data.p95Ms ?? '-'}ms`,
    `  ${pc.bold('Throughput:')} ${data.opsPerSecond} full-catalog validations/sec`,
  ].join('\n');
}
