#!/usr/bin/env node
/**
 * Reads /ui-ux-skills/ on disk and compiles /src/data/uiUxSkillsData.json
 * for the React web application (UiUxCatalogPayload).
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../..');
const UI_UX_DIR = path.join(ROOT_DIR, 'ui-ux-skills');
const OUTPUT_FILE = path.join(ROOT_DIR, 'src/data/uiUxSkillsData.json');

function buildUiUxData() {
  if (!fs.existsSync(UI_UX_DIR)) {
    throw new Error(`UI/UX skills directory not found at ${UI_UX_DIR}. Run generate-ui-ux-skills.js first.`);
  }

  const catalogPath = path.join(UI_UX_DIR, 'catalog.json');
  const catalogMeta = fs.existsSync(catalogPath)
    ? JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
    : { domains: [] };

  const domainDescMap = new Map(
    (catalogMeta.domains || []).map((d) => [d.id, { label: d.label, description: d.description }])
  );

  const domainDirs = fs
    .readdirSync(UI_UX_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const skills = [];
  const domains = [];
  const allSubdomains = new Set();

  for (const domainId of domainDirs) {
    const domainPath = path.join(UI_UX_DIR, domainId);
    const skillDirs = fs
      .readdirSync(domainPath, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    const domainSubdomains = new Set();
    let domainLabel = domainDescMap.get(domainId)?.label || domainId;
    const domainDescription = domainDescMap.get(domainId)?.description || '';

    for (const skillId of skillDirs) {
      const skillPath = path.join(domainPath, skillId);
      const metaPath = path.join(skillPath, 'metadata.json');
      const mdPath = path.join(skillPath, 'SKILL.md');

      if (!fs.existsSync(metaPath) || !fs.existsSync(mdPath)) {
        throw new Error(`Incomplete UI/UX skill at ${skillPath}: missing metadata.json or SKILL.md`);
      }

      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      const skillMd = fs.readFileSync(mdPath, 'utf8');

      if (meta.domainLabel) domainLabel = meta.domainLabel;
      if (meta.subdomain) {
        domainSubdomains.add(meta.subdomain);
        allSubdomains.add(`${domainId}::${meta.subdomain}`);
      }

      skills.push({
        ...meta,
        sourceKind: 'ui-ux',
        skillMd
      });
    }

    domains.push({
      id: domainId,
      label: domainLabel,
      description: domainDescription,
      count: skillDirs.length,
      subdomains: Array.from(domainSubdomains).sort()
    });
  }

  const payload = {
    skills,
    domains,
    stats: {
      totalSkills: skills.length,
      domainCount: domains.length,
      subdomainCount: allSubdomains.size,
      lastGenerated: catalogMeta.generatedAt || new Date().toISOString().slice(0, 10)
    }
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(payload), 'utf8');
  console.log(`✅ Built ${OUTPUT_FILE} (${skills.length} UI/UX skills across ${domains.length} domains)`);
}

buildUiUxData();
