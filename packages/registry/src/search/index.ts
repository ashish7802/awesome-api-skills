import { SkillMetadata } from '@awesome-api-skills/shared-types';
import { RegistryCache } from '../cache/index.js';

export interface SearchQuery {
  term?: string;
  category?: string;
  tags?: string[];
  provider?: string;
  language?: string;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, ' ')
    .split(/\s+/)
    .flatMap((token) => (token.includes('-') ? [token, ...token.split('-')] : [token]))
    .filter((token) => token.length > 1);
}

/**
 * Real inverted-index search engine over RegistryCache entries.
 * Indexes skill id, name, description, categories, tags, and SDK languages.
 */
export class SearchIndex {
  private invertedIndex = new Map<string, Map<string, number>>();
  private skillsById = new Map<string, SkillMetadata>();
  private indexedCount = -1;
  private indexedFingerprint = '';

  constructor(private cache: RegistryCache) {}

  public rebuildIndex(): void {
    const entries = this.cache.getAll().map((e) => e.skill);
    const fingerprint = entries.map((s) => `${s.id}:${s.version || ''}`).join('|');
    if (entries.length === this.indexedCount && fingerprint === this.indexedFingerprint) {
      return;
    }

    this.invertedIndex.clear();
    this.skillsById.clear();

    const addTokens = (skillId: string, text: string | undefined, weight: number) => {
      if (!text) return;
      const seen = new Set<string>();
      for (const token of tokenize(text)) {
        if (seen.has(token)) continue;
        seen.add(token);
        let postings = this.invertedIndex.get(token);
        if (!postings) {
          postings = new Map<string, number>();
          this.invertedIndex.set(token, postings);
        }
        postings.set(skillId, (postings.get(skillId) || 0) + weight);
      }
    };

    for (const skill of entries) {
      if (!skill?.id) continue;
      this.skillsById.set(skill.id, skill);
      addTokens(skill.id, skill.id, 10);
      addTokens(skill.id, skill.name, 8);
      for (const cat of skill.categories || []) addTokens(skill.id, cat, 5);
      for (const tag of skill.tags || []) addTokens(skill.id, tag, 6);
      for (const lang of skill.sdkLanguages || skill.languages || []) addTokens(skill.id, lang, 3);
      addTokens(skill.id, skill.description, 2);
    }

    this.indexedCount = entries.length;
    this.indexedFingerprint = fingerprint;
  }

  public getTermCount(): number {
    this.rebuildIndex();
    return this.invertedIndex.size;
  }

  search(query: SearchQuery): SkillMetadata[] {
    this.rebuildIndex();

    let candidates: Array<{ skill: SkillMetadata; score: number }>;

    if (query.term && query.term.trim().length > 0) {
      const rawTerm = query.term.trim().toLowerCase();
      const queryTokens = tokenize(rawTerm);
      const scoreMap = new Map<string, number>();

      // Exact ID match bonus
      if (this.skillsById.has(rawTerm)) {
        scoreMap.set(rawTerm, 100);
      }

      for (const qToken of queryTokens) {
        // Exact posting lookup (O(1))
        const exactPostings = this.invertedIndex.get(qToken);
        if (exactPostings) {
          for (const [skillId, weight] of exactPostings.entries()) {
            scoreMap.set(skillId, (scoreMap.get(skillId) || 0) + weight * 2);
          }
        }
        // Prefix postings for partial typing (e.g. "pay" -> "payments")
        if (qToken.length >= 3) {
          for (const [indexedToken, postings] of this.invertedIndex.entries()) {
            if (indexedToken !== qToken && indexedToken.startsWith(qToken)) {
              for (const [skillId, weight] of postings.entries()) {
                scoreMap.set(skillId, (scoreMap.get(skillId) || 0) + weight);
              }
            }
          }
        }
      }

      candidates = Array.from(scoreMap.entries())
        .map(([id, score]) => ({ skill: this.skillsById.get(id)!, score }))
        .filter((c) => Boolean(c.skill));
    } else {
      candidates = Array.from(this.skillsById.values()).map((skill) => ({ skill, score: 0 }));
    }

    const catLower = query.category?.toLowerCase();
    const langLower = query.language?.toLowerCase();
    const requiredTags = query.tags?.map((t) => t.toLowerCase());

    return candidates
      .filter(({ skill }) => {
        if (catLower && !(skill.categories || []).some((c) => c.toLowerCase() === catLower)) {
          return false;
        }
        if (
          requiredTags &&
          !requiredTags.every((t) => (skill.tags || []).some((st) => st.toLowerCase() === t))
        ) {
          return false;
        }
        if (
          langLower &&
          !(skill.sdkLanguages || skill.languages || []).some(
            (l) => l.toLowerCase() === langLower,
          )
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (b.skill.popularity || 0) - (a.skill.popularity || 0);
      })
      .map((c) => c.skill);
  }
}
