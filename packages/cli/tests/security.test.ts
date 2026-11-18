import { describe, it, expect } from 'vitest';
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  existsSync,
  rmSync,
  symlinkSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolveSafeTargetDir } from '../src/skill-id.js';
import updateCommand from '../src/commands/update.js';
import createSkillCommand from '../src/commands/create-skill.js';

describe('CLI Security Controls', () => {
  it('allows normal relative workspace target directories', () => {
    const base = mkdtempSync(join(tmpdir(), 'cli-sec-ok-'));
    try {
      const dest = resolveSafeTargetDir(base, '.claude/skills', 'stripe');
      expect(dest).toBe(join(base, '.claude', 'skills', 'stripe'));
    } finally {
      rmSync(base, { recursive: true, force: true });
    }
  });

  it('rejects parent directory traversal in --target', () => {
    const base = mkdtempSync(join(tmpdir(), 'cli-sec-trav-'));
    try {
      expect(() => resolveSafeTargetDir(base, '../../outside', 'stripe')).toThrow(
        /Unsafe target path/,
      );
      expect(() => resolveSafeTargetDir(base, '../sibling', 'stripe')).toThrow(
        /Unsafe target path/,
      );
    } finally {
      rmSync(base, { recursive: true, force: true });
    }
  });

  it('rejects absolute paths in --target', () => {
    const base = mkdtempSync(join(tmpdir(), 'cli-sec-abs-'));
    try {
      expect(() => resolveSafeTargetDir(base, '/tmp', 'stripe')).toThrow(/absolute paths/i);
    } finally {
      rmSync(base, { recursive: true, force: true });
    }
  });

  it('rejects symlinks escaping the workspace boundary', () => {
    const outer = mkdtempSync(join(tmpdir(), 'cli-sec-outer-'));
    const workspace = join(outer, 'workspace');
    const sensitive = join(outer, 'sensitive');
    mkdirSync(workspace, { recursive: true });
    mkdirSync(sensitive, { recursive: true });
    symlinkSync(sensitive, join(workspace, 'escape-link'));
    try {
      expect(() => resolveSafeTargetDir(workspace, 'escape-link', 'stripe')).toThrow(
        /symlink resolves outside/i,
      );
    } finally {
      rmSync(outer, { recursive: true, force: true });
    }
  });

  it('update command audits freshness without mutating metadata.json', async () => {
    const root = mkdtempSync(join(tmpdir(), 'cli-sec-update-'));
    const skillDir = join(root, 'skills', 'demo-api');
    mkdirSync(skillDir, { recursive: true });
    const originalMeta = JSON.stringify(
      { id: 'demo-api', name: 'Demo API', verificationTier: 'unverified' },
      null,
      2,
    );
    writeFileSync(join(skillDir, 'metadata.json'), originalMeta, 'utf8');

    const prevCwd = process.cwd();
    process.chdir(root);
    try {
      const result = (await updateCommand.execute({
        args: ['demo-api'],
        options: {},
      })) as { staleCount: number; checkedCount: number };
      expect(result.checkedCount).toBe(1);
      expect(result.staleCount).toBe(1);
      // Verify file was NOT mutated with a fake lastVerified timestamp
      const after = readFileSync(join(skillDir, 'metadata.json'), 'utf8');
      expect(after).toBe(originalMeta);
    } finally {
      process.chdir(prevCwd);
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('create-skill scaffolds unverified templates without claiming Official or lastVerified', async () => {
    const root = mkdtempSync(join(tmpdir(), 'cli-sec-create-'));
    mkdirSync(join(root, 'skills'), { recursive: true });

    const prevCwd = process.cwd();
    process.chdir(root);
    try {
      await createSkillCommand.execute({
        args: ['sample-service'],
        options: { category: 'Payments', auth: 'api_key' },
      });
      const metaPath = join(root, 'skills', 'sample-service', 'metadata.json');
      expect(existsSync(metaPath)).toBe(true);
      const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
      expect(meta.official).toBe(false);
      expect(meta.verified).toBe(false);
      expect(meta.verificationTier).toBe('unverified');
      expect(meta.lastVerified).toBeUndefined();
      expect(meta.description).not.toMatch(/\bOfficial\b/i);
    } finally {
      process.chdir(prevCwd);
      rmSync(root, { recursive: true, force: true });
    }
  });
});
