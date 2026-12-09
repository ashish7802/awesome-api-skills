import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  filterApiSkills,
  filterUiUxSkills,
  rankSkillsForQuickSearch,
} from '../../src/utils/skillFilters.ts';
import type { Skill } from '../../src/types.ts';

const sampleApiSkills: Skill[] = [
  {
    id: 'stripe',
    name: 'Stripe',
    title: 'Stripe Payments API',
    description: 'Accept payments, subscriptions, and webhook events.',
    categories: ['Payments'],
    tags: ['billing', 'webhooks', 'checkout'],
    supportedAgents: ['claude-code', 'cursor', 'codex-cli', 'gemini-cli'],
    pitfalls: ['Always verify Stripe-Signature using the raw request body.'],
    verificationTier: 'code_example_tested',
    sourceKind: 'api',
  },
  {
    id: 'clerk',
    name: 'Clerk',
    title: 'Clerk Authentication',
    description: 'Drop-in authentication and user management.',
    categories: ['Auth'],
    tags: ['oauth', 'jwt', 'sessions'],
    supportedAgents: ['claude-code', 'copilot'],
    pitfalls: [],
    sourceKind: 'api',
  },
];

const sampleUiUxSkills: Skill[] = [
  {
    id: 'css-container-queries-components',
    name: 'Component-Driven CSS Container Queries',
    title: 'Component-Driven CSS Container Queries (`@container`)',
    description: 'Adapt reusable cards based on parent container width via container-type: inline-size.',
    categories: ['Responsive & Adaptive', 'Container Queries'],
    tags: ['container-queries', 'at-container', 'responsive'],
    standards: ['CSS Containment Module Level 3'],
    domain: '06-responsive-adaptive',
    domainLabel: 'Responsive & Adaptive',
    subdomain: 'Container Queries',
    difficulty: 'Intermediate',
    sourceKind: 'ui-ux',
  },
  {
    id: 'wcag-focus-visible-rings',
    name: 'Accessible Focus-Visible Outlines',
    title: 'WCAG 2.2 Focus Appearance & `:focus-visible` Rings',
    description: 'Keep high-contrast keyboard focus outlines visible without showing rings on mouse click.',
    categories: ['Accessibility (A11y)', 'Keyboard & Focus'],
    tags: ['focus-visible', 'wcag', 'keyboard'],
    standards: ['WCAG 2.2 SC 2.4.13'],
    domain: '05-accessibility-a11y',
    domainLabel: 'Accessibility (A11y)',
    subdomain: 'Keyboard & Focus',
    difficulty: 'Foundational',
    sourceKind: 'ui-ux',
  },
];

describe('filterApiSkills', () => {
  it('matches skills by tags and multi-token queries', () => {
    const res = filterApiSkills(sampleApiSkills, {
      query: 'webhooks billing',
      category: 'All',
      agent: 'All',
      onlyEnhancedPitfalls: false,
    });
    assert.deepEqual(res.map((s) => s.id), ['stripe']);
  });

  it('filters by newly supported agents codex-cli and gemini-cli', () => {
    const codex = filterApiSkills(sampleApiSkills, {
      query: '',
      category: 'All',
      agent: 'codex-cli',
      onlyEnhancedPitfalls: false,
    });
    const gemini = filterApiSkills(sampleApiSkills, {
      query: '',
      category: 'All',
      agent: 'gemini-cli',
      onlyEnhancedPitfalls: false,
    });
    assert.deepEqual(codex.map((s) => s.id), ['stripe']);
    assert.deepEqual(gemini.map((s) => s.id), ['stripe']);
  });

  it('filters by enhanced pitfalls flag', () => {
    const res = filterApiSkills(sampleApiSkills, {
      query: '',
      category: 'All',
      agent: 'All',
      onlyEnhancedPitfalls: true,
    });
    assert.deepEqual(res.map((s) => s.id), ['stripe']);
  });
});

describe('filterUiUxSkills', () => {
  it('filters cleanly across domain, subdomain, difficulty, and web standards query', () => {
    const res = filterUiUxSkills(sampleUiUxSkills, {
      query: 'wcag 2.2 focus',
      domain: '05-accessibility-a11y',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Foundational',
    });
    assert.deepEqual(res.map((s) => s.id), ['wcag-focus-visible-rings']);
  });

  it('returns empty array when difficulty conflicts with domain match', () => {
    const res = filterUiUxSkills(sampleUiUxSkills, {
      query: 'container',
      domain: '06-responsive-adaptive',
      subdomain: 'All',
      difficulty: 'Advanced',
    });
    assert.equal(res.length, 0);
  });
});

describe('rankSkillsForQuickSearch', () => {
  it('ranks exact ID matches first across combined API and UI/UX skills', () => {
    const combined = [...sampleApiSkills, ...sampleUiUxSkills];
    const hits = rankSkillsForQuickSearch(combined, 'stripe');
    assert.equal(hits[0]?.id, 'stripe');
  });

  it('surfaces UI/UX skills accurately by standard or tag token', () => {
    const combined = [...sampleApiSkills, ...sampleUiUxSkills];
    const hits = rankSkillsForQuickSearch(combined, 'at-container');
    assert.equal(hits.length, 1);
    assert.equal(hits[0]?.id, 'css-container-queries-components');
  });
});
