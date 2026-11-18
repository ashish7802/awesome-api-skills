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
  name: 'create-skill',
  aliases: ['new', 'scaffold'],
  description: 'Scaffold a new unverified API skill template',
  arguments: '<skill-id>',
  options: {
    category: { type: 'string', description: 'Primary skill category (e.g. Payments, AI)' },
    auth: { type: 'string', description: 'Authentication type (api_key, oauth2, bearer, basic)' },
  },
  examples: [
    'awesome-api create-skill my-api',
    'awesome-api create-skill payment-gateway --category=Payments --auth=api_key',
  ],
  async execute(context) {
    const skillId = context.args[0];
    if (skillId) assertSkillId(skillId);
    if (!skillId) {
      throw new Error('Skill ID is required. Example: awesome-api create-skill my-api');
    }

    const root = findRepoRoot();
    const targetDir = path.join(root, 'skills', skillId);

    if (fs.existsSync(targetDir)) {
      throw new Error(`Skill folder '${skillId}' already exists at ${targetDir}`);
    }

    fs.mkdirSync(path.join(targetDir, 'examples'), { recursive: true });

    const category = (context.options.category as string) || 'General';
    const authType = (context.options.auth as string) || 'api_key';
    const displayName = skillId
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    const metadata = {
      id: skillId,
      name: displayName,
      description: `Community-authored SKILL.md integration guide for the ${displayName} API (unverified scaffold).`,
      version: '1.0.0',
      license: 'MIT',
      official: false,
      verified: false,
      verificationTier: 'unverified',
      categories: [category],
      tags: [skillId, 'api', category.toLowerCase()],
      sdkLanguages: ['typescript', 'python'],
      languages: ['typescript', 'python'],
      authType,
      supportedAgents: ['claude-code', 'cursor', 'codex-cli', 'gemini-cli'],
    };

    const envPrefix = skillId.toUpperCase().replace(/-/g, '_');
    const skillMarkdown = `---
name: ${skillId}
description: ${metadata.description}
---

# ${displayName}

> **Verification Tier:** \`unverified\` (scaffold — verify against official vendor docs before promotion)

## Overview
Document verified endpoints, official SDK packages, and production integration patterns for ${displayName}.

## Authentication
Configure credentials strictly via environment variables:
\`\`\`bash
export ${envPrefix}_API_KEY="your_api_key_here"
\`\`\`

## Quickstart Example
\`\`\`typescript
const apiKey = process.env.${envPrefix}_API_KEY;
if (!apiKey) {
  throw new Error('Missing ${envPrefix}_API_KEY');
}
\`\`\`

## Error Handling & Rate Limits
Document retryable status codes (\`429\`, \`5xx\`), \`Retry-After\` handling, and timeouts.

## Security Best Practices
- Never expose secret keys in client-side bundles.
- Validate webhook signatures using raw request bodies and constant-time comparison.
`;

    fs.writeFileSync(
      path.join(targetDir, 'metadata.json'),
      JSON.stringify(metadata, null, 2) + '\n',
      'utf8',
    );
    fs.writeFileSync(path.join(targetDir, 'SKILL.md'), skillMarkdown, 'utf8');

    return {
      skillId,
      createdPath: targetDir,
      filesCreated: ['metadata.json', 'SKILL.md'],
      message: `Scaffolding completed for unverified skill '${skillId}'`,
    };
  },
};

export default command;

export function formatCreateSkillOutput(data: {
  skillId: string;
  createdPath: string;
  filesCreated: string[];
  message: string;
}): string {
  return [
    pc.green(`✔ ${data.message}`),
    `  ${pc.bold('Folder:')} ${data.createdPath}`,
    `  ${pc.bold('Files:')} ${data.filesCreated.join(', ')}`,
  ].join('\n');
}
