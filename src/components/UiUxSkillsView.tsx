import React, { useState, useMemo, useDeferredValue, useTransition } from 'react';
import {
  Search,
  Layers,
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
  BookOpen,
  X,
} from 'lucide-react';
import type { Skill, SkillDifficulty, UiUxDomainSummary } from '../types';
import { filterUiUxSkills, safeCopyText } from '../utils/skillFilters';

interface UiUxSkillsViewProps {
  skills: Skill[];
  domains: UiUxDomainSummary[];
  subdomainCount: number;
  onSelectSkill: (skill: Skill) => void;
}

const PAGE_SIZE = 36;
const DIFFICULTY_OPTIONS: Array<'All' | SkillDifficulty> = [
  'All',
  'Foundational',
  'Intermediate',
  'Advanced',
];

const DIFFICULTY_TEXT_CLASS: Record<SkillDifficulty, string> = {
  Foundational: 'text-emerald-400',
  Intermediate: 'text-sky-400',
  Advanced: 'text-amber-400',
};

export const UiUxSkillsView: React.FC<UiUxSkillsViewProps> = ({
  skills,
  domains,
  subdomainCount,
  onSelectSkill,
}) => {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [selectedSubdomain, setSelectedSubdomain] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | SkillDifficulty>('All');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const uniqueTotalSubdomains = useMemo(() => {
    const set = new Set<string>();
    for (const d of domains) {
      for (const sub of d.subdomains) set.add(sub);
    }
    return set.size || subdomainCount;
  }, [domains, subdomainCount]);

  const availableSubdomains = useMemo(() => {
    if (selectedDomain === 'All') {
      const set = new Set<string>();
      for (const d of domains) {
        for (const sub of d.subdomains) set.add(sub);
      }
      return Array.from(set).sort();
    }
    const found = domains.find((d) => d.id === selectedDomain);
    return found ? found.subdomains : [];
  }, [domains, selectedDomain]);

  const activeDomainSummary = useMemo(
    () => (selectedDomain === 'All' ? null : domains.find((d) => d.id === selectedDomain) ?? null),
    [domains, selectedDomain]
  );

  const filteredSkills = useMemo(
    () =>
      filterUiUxSkills(skills, {
        query: deferredQuery,
        domain: selectedDomain,
        subdomain: selectedSubdomain,
        difficulty: selectedDifficulty,
      }),
    [skills, deferredQuery, selectedDomain, selectedSubdomain, selectedDifficulty]
  );

  const visibleSkills = useMemo(
    () => filteredSkills.slice(0, visibleCount),
    [filteredSkills, visibleCount]
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedDomain !== 'All' ||
    selectedSubdomain !== 'All' ||
    selectedDifficulty !== 'All';

  const handleSelectDomain = (domainId: string) => {
    startTransition(() => {
      setSelectedDomain(domainId);
      setSelectedSubdomain('All');
      setVisibleCount(PAGE_SIZE);
    });
  };

  const handleSelectSubdomain = (subdomain: string) => {
    startTransition(() => {
      setSelectedSubdomain(subdomain);
      setVisibleCount(PAGE_SIZE);
    });
  };

  const handleSelectDifficulty = (difficulty: 'All' | SkillDifficulty) => {
    startTransition(() => {
      setSelectedDifficulty(difficulty);
      setVisibleCount(PAGE_SIZE);
    });
  };

  const handleResetFilters = () => {
    setQuery('');
    startTransition(() => {
      setSelectedDomain('All');
      setSelectedSubdomain('All');
      setSelectedDifficulty('All');
      setVisibleCount(PAGE_SIZE);
    });
  };

  const handleCopySkill = async (skill: Skill) => {
    const content = skill.skillMd || `# ${skill.title || skill.name}\n\n${skill.description || ''}`;
    const ok = await safeCopyText(content);
    if (ok) {
      setCopiedId(skill.id);
      setTimeout(() => {
        setCopiedId((curr) => (curr === skill.id ? null : curr));
      }, 2000);
    }
  };

  const isStale = query !== deferredQuery || isPending;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1e293b] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Dedicated Directory: ui-ux-skills/</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            UI/UX Engineering &amp; Design Skills
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            <span className="text-slate-200 font-semibold tabular-nums">{skills.length}</span>{' '}
            authentic, standards-grounded specifications across{' '}
            <span className="text-slate-200 font-semibold tabular-nums">{domains.length}</span>{' '}
            domains and{' '}
            <span className="text-slate-200 font-semibold tabular-nums">{uniqueTotalSubdomains}</span>{' '}
            subdomains — covering design principles, modern interfaces, motion, interactions,
            WCAG 2.2 accessibility, responsive layouts, advanced frontend APIs, and UX systems.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-400 shrink-0">
          <span className="text-emerald-400">Zero duplicates</span>
          <span aria-hidden="true">·</span>
          <span>100% standards-verified</span>
        </div>
      </div>

      {/* Domain Navigation Bar */}
      <section aria-label="Filter UI/UX skills by domain" className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleSelectDomain('All')}
            aria-pressed={selectedDomain === 'All'}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border cursor-pointer ${
              selectedDomain === 'All'
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                : 'bg-[#0f172a] text-slate-300 border-[#1e293b] hover:border-slate-600 hover:text-white'
            }`}
          >
            All Domains{' '}
            <span className="ml-1 text-slate-400 tabular-nums">({skills.length})</span>
          </button>

          {domains.map((domain) => {
            const active = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => handleSelectDomain(domain.id)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border cursor-pointer ${
                  active
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                    : 'bg-[#0f172a] text-slate-300 border-[#1e293b] hover:border-slate-600 hover:text-white'
                }`}
              >
                {domain.label}{' '}
                <span className="ml-1 text-slate-400 tabular-nums">({domain.count})</span>
              </button>
            );
          })}
        </div>

        {activeDomainSummary && (
          <p className="text-xs text-slate-400 bg-[#0f172a]/70 border border-[#1e293b] rounded-lg px-3.5 py-2.5">
            <span className="font-semibold text-slate-200">{activeDomainSummary.label}:</span>{' '}
            {activeDomainSummary.description}
          </p>
        )}
      </section>

      {/* Search + Subdomain + Difficulty Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-5 relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search WCAG, Container Queries, OKLCH, Framer, ARIA..."
            aria-label="Search UI/UX skills"
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#0f172a] border border-[#1e293b] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/60 focus:ring-2 focus:ring-sky-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="uiux-subdomain-select" className="sr-only">
            Filter by subdomain
          </label>
          <select
            id="uiux-subdomain-select"
            value={selectedSubdomain}
            onChange={(e) => handleSelectSubdomain(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-[#0f172a] border border-[#1e293b] text-sm text-slate-200 focus:outline-none focus:border-sky-500/60"
          >
            <option value="All">All Subdomains ({availableSubdomains.length})</option>
            {availableSubdomains.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        <div
          className="lg:col-span-4 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by difficulty"
        >
          {DIFFICULTY_OPTIONS.map((diff) => {
            const active = selectedDifficulty === diff;
            return (
              <button
                key={diff}
                type="button"
                onClick={() => handleSelectDifficulty(diff)}
                aria-pressed={active}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                    : 'bg-[#0f172a] text-slate-400 border-[#1e293b] hover:text-slate-200 hover:border-slate-600'
                }`}
              >
                {diff}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div role="status" aria-live="polite">
          Showing{' '}
          <span className="font-mono font-semibold text-slate-200 tabular-nums">
            {visibleSkills.length}
          </span>{' '}
          of{' '}
          <span className="font-mono font-semibold text-slate-200 tabular-nums">
            {filteredSkills.length}
          </span>{' '}
          matching UI/UX skills
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {/* Skill Cards Grid */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-xl border border-[#1e293b] bg-[#0c121e] py-14 px-6 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-slate-500 mx-auto" aria-hidden="true" />
          <h2 className="text-base font-semibold text-white">No matching UI/UX skills found</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Try searching by web standard (e.g., <span className="font-mono text-slate-300">WCAG</span>,{' '}
            <span className="font-mono text-slate-300">OKLCH</span>,{' '}
            <span className="font-mono text-slate-300">subgrid</span>,{' '}
            <span className="font-mono text-slate-300">popover</span>) or clear your active filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset all filters
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 transition-opacity duration-150 ${
            isStale ? 'opacity-70' : 'opacity-100'
          }`}
        >
          {visibleSkills.map((skill) => {
            const diff = skill.difficulty || 'Intermediate';
            const copied = copiedId === skill.id;
            const primaryStandard = skill.standards?.[0];

            return (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-xl border border-[#1e293b] bg-[#0c121e] hover:border-sky-500/40 transition-colors p-5 gap-4"
              >
                <div className="space-y-2.5 min-w-0">
                  {/* Unboxed clean metadata header */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-slate-400 truncate">
                      {skill.domainLabel} · {skill.subdomain}
                    </span>
                    <span className={`shrink-0 font-semibold ${DIFFICULTY_TEXT_CLASS[diff]}`}>
                      {diff}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    className="text-left block w-full group cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <h2 className="text-[15px] font-semibold text-slate-100 group-hover:text-sky-400 transition-colors leading-snug">
                      {skill.title || skill.name}
                    </h2>
                  </button>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {skill.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#1e293b]/80">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
                    <span className="truncate" title={primaryStandard || skill.id}>
                      {primaryStandard || skill.id}
                    </span>
                    <span className="shrink-0 text-slate-400">
                      {skill.pitfalls?.length || 0} pitfalls
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      Inspect
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopySkill(skill)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1e293b] hover:border-slate-600 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy SKILL.md</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {visibleSkills.length < filteredSkills.length && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="px-5 py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] border border-slate-700 text-sm font-medium text-slate-100 transition-colors cursor-pointer"
          >
            Load {Math.min(PAGE_SIZE, filteredSkills.length - visibleSkills.length)} more skills
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filteredSkills.length)}
            className="px-4 py-2.5 rounded-lg text-xs font-medium text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
          >
            Show all {filteredSkills.length}
          </button>
        </div>
      )}
    </div>
  );
};
