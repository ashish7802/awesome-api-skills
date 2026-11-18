import { describe, it, expect } from 'vitest';
import { RegistryCache } from '../src/cache/index.js';
import { SearchIndex } from '../src/search/index.js';
import type { SkillMetadata } from '@awesome-api-skills/shared-types';

function makeSkill(partial: Partial<SkillMetadata> & { id: string; name: string }): SkillMetadata {
  return {
    description: 'Default description for testing.',
    version: '1.0.0',
    license: 'MIT',
    categories: ['AI'],
    tags: [partial.id],
    sdkLanguages: ['typescript'],
    authType: 'api_key',
    supportedAgents: ['cursor'],
    ...partial,
  };
}

describe('Inverted-Index SearchIndex', () => {
  it('ranks multi-word queries like "embeddings vector rag" accurately', () => {
    const cache = new RegistryCache();
    cache.set(
      makeSkill({
        id: 'qdrant',
        name: 'Qdrant',
        description: 'High-performance vector database for embeddings and RAG retrieval.',
        categories: ['Databases', 'AI'],
        tags: ['vector', 'embeddings', 'rag', 'qdrant'],
      }),
      'local',
    );
    cache.set(
      makeSkill({
        id: 'stripe',
        name: 'Stripe',
        description: 'Online payment processing and webhooks.',
        categories: ['Payments'],
        tags: ['payments', 'billing', 'stripe'],
      }),
      'local',
    );

    const index = new SearchIndex(cache);
    expect(index.getTermCount()).toBeGreaterThan(5);

    const results = index.search({ term: 'embeddings vector rag' });
    expect(results.length).toBe(1);
    expect(results[0].id).toBe('qdrant');
  });

  it('safely handles skills with missing optional tags/sdkLanguages without crashing', () => {
    const cache = new RegistryCache();
    const sparse = {
      id: 'sparse',
      name: 'Sparse Skill',
      description: 'Skill with omitted arrays',
      version: '1.0.0',
      license: 'MIT',
      categories: ['Cloud'],
      authType: 'api_key',
      supportedAgents: ['cursor'],
    } as unknown as SkillMetadata;
    cache.set(sparse, 'local');

    const index = new SearchIndex(cache);
    expect(() => index.search({ tags: ['cloud'], language: 'typescript' })).not.toThrow();
    expect(index.search({ tags: ['cloud'] })).toEqual([]);
  });
});
