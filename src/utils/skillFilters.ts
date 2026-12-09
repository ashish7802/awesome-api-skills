import type { Skill, SkillDifficulty } from '../types';

export interface ApiSkillFilterOptions {
  query: string;
  category: string;
  agent: string;
  onlyEnhancedPitfalls: boolean;
}

export interface UiUxSkillFilterOptions {
  query: string;
  domain: string;
  subdomain: string;
  difficulty: 'All' | SkillDifficulty;
}

function normalizeQueryTokens(query: string): string[] {
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function buildSkillSearchText(skill: Skill): string {
  return [
    skill.id,
    skill.name,
    skill.title ?? '',
    skill.description ?? '',
    skill.domainLabel ?? '',
    skill.subdomain ?? '',
    ...(skill.categories ?? []),
    ...(skill.tags ?? []),
    ...(skill.languages ?? []),
    ...(skill.standards ?? []),
  ]
    .join(' ')
    .toLowerCase();
}

export function filterApiSkills(skills: Skill[], options: ApiSkillFilterOptions): Skill[] {
  const tokens = normalizeQueryTokens(options.query);

  return skills.filter((skill) => {
    if (tokens.length > 0) {
      const haystack = buildSkillSearchText(skill);
      if (!tokens.every((t) => haystack.includes(t))) {
        return false;
      }
    }

    if (options.category !== 'All' && !(skill.categories ?? []).includes(options.category)) {
      return false;
    }

    if (options.agent !== 'All' && !(skill.supportedAgents ?? []).includes(options.agent)) {
      return false;
    }

    if (
      options.onlyEnhancedPitfalls &&
      !((skill.pitfalls && skill.pitfalls.length > 0) || skill.verificationTier === 'code_example_tested')
    ) {
      return false;
    }

    return true;
  });
}

export function filterUiUxSkills(skills: Skill[], options: UiUxSkillFilterOptions): Skill[] {
  const tokens = normalizeQueryTokens(options.query);

  return skills.filter((skill) => {
    if (options.domain !== 'All' && skill.domain !== options.domain) {
      return false;
    }

    if (options.subdomain !== 'All' && skill.subdomain !== options.subdomain) {
      return false;
    }

    if (options.difficulty !== 'All' && skill.difficulty !== options.difficulty) {
      return false;
    }

    if (tokens.length > 0) {
      const haystack = buildSkillSearchText(skill);
      if (!tokens.every((t) => haystack.includes(t))) {
        return false;
      }
    }

    return true;
  });
}

export function rankSkillsForQuickSearch(skills: Skill[], query: string, limit = 16): Skill[] {
  const trimmed = query.toLowerCase().trim();
  if (!trimmed) {
    return skills.slice(0, limit);
  }

  const tokens = normalizeQueryTokens(trimmed);
  const scored: Array<{ skill: Skill; score: number }> = [];

  for (const skill of skills) {
    const idLower = skill.id.toLowerCase();
    const nameLower = (skill.title || skill.name || '').toLowerCase();
    const tagsLower = (skill.tags ?? []).map((t) => t.toLowerCase());
    const haystack = buildSkillSearchText(skill);

    if (!tokens.every((t) => haystack.includes(t))) {
      continue;
    }

    let score = 1;
    if (idLower === trimmed || nameLower === trimmed) score += 100;
    else if (idLower.startsWith(trimmed) || nameLower.startsWith(trimmed)) score += 45;
    else if (idLower.includes(trimmed) || nameLower.includes(trimmed)) score += 25;

    for (const token of tokens) {
      if (idLower.includes(token)) score += 12;
      if (nameLower.includes(token)) score += 10;
      if (tagsLower.some((t) => t.includes(token))) score += 6;
    }

    scored.push({ skill, score });
  }

  scored.sort((a, b) => b.score - a.score || a.skill.id.localeCompare(b.skill.id));
  return scored.slice(0, limit).map((entry) => entry.skill);
}

export async function safeCopyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for restricted iframe contexts
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    }
  } catch {
    return false;
  }

  return false;
}
