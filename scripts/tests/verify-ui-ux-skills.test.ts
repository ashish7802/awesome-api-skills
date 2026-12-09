import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const UI_UX_DIR = path.join(ROOT_DIR, 'ui-ux-skills');
const DATA_FILE = path.join(ROOT_DIR, 'src/data/uiUxSkillsData.json');

const FORBIDDEN_PATTERNS = [
  /lorem ipsum/i,
  /\bTODO\b/,
  /\bTBD\b/,
  /placeholder skill/i,
  /fake skill/i,
  /coming soon/i,
];

const VALID_DIFFICULTIES = new Set(['Foundational', 'Intermediate', 'Advanced']);

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[`'’"()[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

describe('UI/UX Skills Directory Integrity Audit', () => {
  it('contains 8 organized domain directories with 450–600 strictly authentic skills', () => {
    assert.ok(fs.existsSync(UI_UX_DIR), 'ui-ux-skills directory must exist');
    assert.ok(fs.existsSync(path.join(UI_UX_DIR, 'README.md')), 'ui-ux-skills/README.md must exist');
    assert.ok(fs.existsSync(path.join(UI_UX_DIR, 'catalog.json')), 'ui-ux-skills/catalog.json must exist');

    const domainDirs = fs
      .readdirSync(UI_UX_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    assert.equal(domainDirs.length, 8, `Expected 8 domain directories, got ${domainDirs.length}`);

    const seenIds = new Set<string>();
    const seenTitles = new Set<string>();
    let totalSkills = 0;

    for (const domainId of domainDirs) {
      const domainPath = path.join(UI_UX_DIR, domainId);
      const skillDirs = fs
        .readdirSync(domainPath, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();

      assert.ok(
        skillDirs.length >= 50,
        `Domain ${domainId} should have >= 50 authentic skills, found ${skillDirs.length}`
      );

      for (const skillId of skillDirs) {
        totalSkills += 1;
        assert.ok(!seenIds.has(skillId), `Duplicate skill ID detected: ${skillId}`);
        seenIds.add(skillId);

        const skillDir = path.join(domainPath, skillId);
        const metaPath = path.join(skillDir, 'metadata.json');
        const mdPath = path.join(skillDir, 'SKILL.md');

        assert.ok(fs.existsSync(metaPath), `Missing metadata.json in ${domainId}/${skillId}`);
        assert.ok(fs.existsSync(mdPath), `Missing SKILL.md in ${domainId}/${skillId}`);

        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        const md = fs.readFileSync(mdPath, 'utf8');

        assert.equal(meta.id, skillId, `metadata.json id must match folder name ${skillId}`);
        assert.equal(meta.sourceKind, 'ui-ux');
        assert.equal(meta.domain, domainId);
        assert.ok(VALID_DIFFICULTIES.has(meta.difficulty), `Invalid difficulty on ${skillId}`);
        assert.ok(typeof meta.title === 'string' && meta.title.trim().length >= 8, `Title too short on ${skillId}`);

        const normTitle = normalizeTitle(meta.title);
        assert.ok(!seenTitles.has(normTitle), `Duplicate normalized title "${meta.title}" on ${skillId}`);
        seenTitles.add(normTitle);

        assert.ok(
          typeof meta.links?.docs === 'string' && /^https:\/\/.+/.test(meta.links.docs),
          `Invalid HTTPS authoritative reference URL on ${skillId}: ${meta.links?.docs}`
        );
        assert.ok(Array.isArray(meta.pitfalls) && meta.pitfalls.length >= 2, `Need >= 2 pitfalls on ${skillId}`);
        assert.ok(Array.isArray(meta.checklist) && meta.checklist.length >= 2, `Need >= 2 checklist items on ${skillId}`);

        // Verify SKILL.md structure and non-stub implementation block
        assert.match(md, /^#\s+.+/m, `Missing H1 heading in ${skillId}/SKILL.md`);
        const codeMatch = md.match(/```[a-z0-9-]*\n([\s\S]*?)```/i);
        assert.ok(codeMatch && codeMatch[1].trim().length >= 25, `Missing substantive code example in ${skillId}/SKILL.md`);
        assert.match(md, /## Common Pitfalls to Avoid/, `Missing Pitfalls section in ${skillId}/SKILL.md`);
        assert.match(md, /## Verification Checklist/, `Missing Checklist section in ${skillId}/SKILL.md`);

        for (const forbidden of FORBIDDEN_PATTERNS) {
          assert.ok(!forbidden.test(md), `Forbidden placeholder pattern ${forbidden} found in ${skillId}`);
        }
      }
    }

    assert.ok(
      totalSkills >= 450 && totalSkills <= 600,
      `Total UI/UX skills must be between 450 and 600, found ${totalSkills}`
    );

    // Cross-check compiled React payload matches on-disk directory 100%
    assert.ok(fs.existsSync(DATA_FILE), 'src/data/uiUxSkillsData.json must exist');
    const dataPayload = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    assert.equal(dataPayload.skills.length, totalSkills, 'uiUxSkillsData.json skill count must match on-disk count');
    assert.equal(dataPayload.domains.length, 8, 'uiUxSkillsData.json must include all 8 domains');
    assert.equal(dataPayload.stats.totalSkills, totalSkills);
  });
});
