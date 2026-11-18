import fs from 'fs';
import path from 'path';
import { Command } from '../interfaces.js';
import pc from 'picocolors';

function findRepoRoot(): string {
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, 'skills'))) {
      return dir;
    }
    dir = path.dirname(dir);
  }
  return process.cwd();
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, ' ')
    .split(/\s+/)
    .flatMap((tok) => (tok.includes('-') ? [tok, ...tok.split('-')] : [tok]))
    .filter((tok) => tok.length > 1);
}

interface LoadedSkill {
  id: string;
  meta: Record<string, unknown>;
  bodyText: string;
}

function loadSkills(root: string): LoadedSkill[] {
  const skillsDir = path.join(root, 'skills');
  if (!fs.existsSync(skillsDir)) return [];
  return fs
    .readdirSync(skillsDir)
    .filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
    .map((id) => {
      const metaPath = path.join(skillsDir, id, 'metadata.json');
      const mdPath = path.join(skillsDir, id, 'SKILL.md');
      const meta = fs.existsSync(metaPath)
        ? JSON.parse(fs.readFileSync(metaPath, 'utf8'))
        : { name: id, categories: [] };
      // Read first 2KB of SKILL.md for high-signal domain keyword indexing (e.g. RAG, embeddings, webhooks)
      let bodyText = '';
      if (fs.existsSync(mdPath)) {
        bodyText = fs.readFileSync(mdPath, 'utf8').slice(0, 2048);
      }
      return { id, meta, bodyText };
    });
}

function searchWithInvertedIndex(skills: LoadedSkill[], query: string) {
  const inverted = new Map<string, Map<string, number>>();
  const byId = new Map<string, LoadedSkill>();

  const indexField = (skillId: string, text: string, weight: number) => {
    const seen = new Set<string>();
    for (const token of tokenize(text)) {
      if (seen.has(token)) continue;
      seen.add(token);
      let postings = inverted.get(token);
      if (!postings) {
        postings = new Map<string, number>();
        inverted.set(token, postings);
      }
      postings.set(skillId, (postings.get(skillId) || 0) + weight);
    }
  };

  for (const s of skills) {
    byId.set(s.id, s);
    indexField(s.id, s.id, 12);
    indexField(s.id, String(s.meta.name || ''), 10);
    indexField(s.id, ((s.meta.categories as string[]) || []).join(' '), 6);
    indexField(s.id, ((s.meta.tags as string[]) || []).join(' '), 8);
    indexField(s.id, String(s.meta.description || ''), 4);
    indexField(s.id, s.bodyText, 2);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const queryTokens = Array.from(new Set(tokenize(normalizedQuery)));
  const scores = new Map<string, number>();
  const matchedTerms = new Map<string, number>();

  if (byId.has(normalizedQuery)) {
    scores.set(normalizedQuery, 100);
    matchedTerms.set(normalizedQuery, queryTokens.length || 1);
  }

  for (const qToken of queryTokens) {
    const exact = inverted.get(qToken);
    if (exact) {
      for (const [skillId, weight] of exact.entries()) {
        scores.set(skillId, (scores.get(skillId) || 0) + weight * 2);
        matchedTerms.set(skillId, (matchedTerms.get(skillId) || 0) + 1);
      }
    }
    if (qToken.length >= 3) {
      for (const [token, postings] of inverted.entries()) {
        if (token !== qToken && token.startsWith(qToken)) {
          for (const [skillId, weight] of postings.entries()) {
            scores.set(skillId, (scores.get(skillId) || 0) + weight);
            if (!exact?.has(skillId)) {
              matchedTerms.set(skillId, (matchedTerms.get(skillId) || 0) + 0.5);
            }
          }
        }
      }
    }
  }

  return Array.from(scores.entries())
    .map(([id, rawScore]) => {
      const skill = byId.get(id)!;
      const coverageBonus = (matchedTerms.get(id) || 0) * 15;
      const totalScore = Number((rawScore + coverageBonus).toFixed(2));
      return { id, meta: skill.meta, score: totalScore };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

const command: Command = {
  name: 'search',
  aliases: ['s'],
  description: 'Search skills using an inverted token index across names, tags, categories, and docs',
  arguments: '<term>',
  options: {},
  examples: [
    'awesome-api search stripe',
    'awesome-api search "embeddings vector rag"',
    'awesome-api search payment webhooks',
  ],
  async execute(context) {
    const term = context.args.join(' ').trim();
    if (!term) throw new Error('Search term is required. Example: awesome-api search stripe');

    const root = findRepoRoot();
    const skills = loadSkills(root);
    const results = searchWithInvertedIndex(skills, term);

    if (!results.length) {
      return {
        query: term,
        count: 0,
        message: `No skills matched "${term}". Try: payment, database, auth, embeddings, ai`,
        results: [],
      };
    }

    return {
      query: term,
      count: results.length,
      results: results.map((r) => ({
        id: r.id,
        name: r.meta.name || r.id,
        categories: r.meta.categories || [],
        verificationTier: r.meta.verificationTier || 'unverified',
        path: `skills/${r.id}/SKILL.md`,
        score: r.score,
      })),
      next: `Open skills/${results[0].id}/SKILL.md or run: npm run dev`,
    };
  },
};

export default command;

export function formatSearchResults(data: {
  query: string;
  count: number;
  results: Array<{ id: string; name: string; categories: string[]; path: string }>;
  next?: string;
  message?: string;
}): string {
  if (!data.count) {
    return `${pc.yellow('No results')} for "${data.query}"\n  ${data.message || ''}`;
  }
  const lines = data.results.map(
    (r) =>
      `  ${pc.cyan(r.id.padEnd(20))} ${pc.dim((r.categories || []).join(', '))}\n  ${pc.dim('→')} ${r.path}`,
  );
  return `${pc.bold(`${data.count} skill(s)`)} for "${data.query}"\n\n${lines.join('\n\n')}\n\n${pc.green('Next:')} ${data.next || ''}`;
}
