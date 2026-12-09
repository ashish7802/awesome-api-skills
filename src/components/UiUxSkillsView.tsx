import React, { useState, useMemo, useDeferredValue, useTransition } from 'react';
import {
  Search,
  Layers,
  Copy,
  Check,
  ArrowRight,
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

const DIFFICULTY_BADGE_CLASS: Record<SkillDifficulty, string> = {
  Foundational: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  Intermediate: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
  Advanced: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Directory: ui-ux-skills/</span>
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
            subdomains — design laws, motion, WCAG 2.2 accessibility, responsive layouts, and design systems.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono text-slate-400 bg-[#0b101b] px-3.5 py-2 rounded-xl border border-slate-800/80 shrink-0 self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-violet-400" aria-hidden="true" />
          <span role="status" aria-live="polite" className="tabular-nums">
            Showing <strong className="text-white">{visibleSkills.length}</strong> of {filteredSkills.length}
          </span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-4">
        {/* Domain Navigation Bar */}
        <section aria-label="Filter UI/UX skills by domain" className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectDomain('All')}
              aria-pressed={selectedDomain === 'All'}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border cursor-pointer ${
                selectedDomain === 'All'
                  ? 'bg-violet-500/15 text-violet-200 border-violet-500/40 font-semibold'
                  : 'bg-[#060911] text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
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
                      ? 'bg-violet-500/15 text-violet-200 border-violet-500/40 font-semibold'
                      : 'bg-[#060911] text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {domain.label}{' '}
                  <span className="ml-1 text-slate-400 tabular-nums">({domain.count})</span>
                </button>
              );
            })}
          </div>

          {activeDomainSummary && (
            <p className="text-xs text-slate-300 bg-[#060911] border border-slate-800/80 rounded-xl px-3.5 py-2.5">
              <span className="font-semibold text-violet-300">{activeDomainSummary.label}:</span>{' '}
              {activeDomainSummary.description}
            </p>
          )}
        </section>

        {/* Search + Subdomain + Difficulty Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center pt-1 border-t border-slate-800/60">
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
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#060911] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400/70 transition-colors"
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
              className="w-full px-3 py-2.5 rounded-xl bg-[#060911] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-400/70 cursor-pointer"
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
            className="lg:col-span-4 flex flex-wrap items-center justify-between gap-1.5"
            role="group"
            aria-label="Filter by difficulty"
          >
            <div className="flex flex-wrap items-center gap-1.5">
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
                        ? 'bg-violet-500/15 text-violet-200 border-violet-500/40 font-semibold'
                        : 'bg-[#060911] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-violet-300 hover:text-violet-200 text-xs font-medium cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Skill Cards Grid */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-2xl border border-slate-800/80 bg-[#0b101b] py-14 px-6 text-center space-y-3">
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
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-500 text-white font-semibold text-sm hover:bg-violet-400 transition-colors cursor-pointer"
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
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b101b] hover:bg-[#111827] hover:border-violet-500/45 transition-all p-5 gap-4 shadow-sm hover:shadow-lg hover:shadow-violet-500/5"
              >
                <button
                  type="button"
                  onClick={() => onSelectSkill(skill)}
                  className="space-y-2.5 min-w-0 text-left cursor-pointer rounded-lg"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-violet-300/90 truncate">
                      {skill.domainLabel} · {skill.subdomain}
                    </span>
                    <span className={`shrink-0 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${DIFFICULTY_BADGE_CLASS[diff]}`}>
                      {diff}
                    </span>
                  </div>

                  <h2 className="text-[15px] font-semibold text-slate-100 group-hover:text-violet-300 transition-colors leading-snug">
                    {skill.title || skill.name}
                  </h2>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {skill.description}
                  </p>
                </button>

                <div className="space-y-3 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
                    <span className="truncate" title={primaryStandard || skill.id}>
                      {primaryStandard || skill.id}
                    </span>
                    <span className="shrink-0 text-slate-400 tabular-nums">
                      {skill.pitfalls?.length || 0} pitfalls
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopySkill(skill)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-violet-300 transition-colors cursor-pointer"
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

                    <button
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-violet-300 hover:text-violet-200 transition-colors cursor-pointer"
                    >
                      Inspect <ArrowRight className="w-3 h-3" aria-hidden="true" />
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
            className="px-5 py-2.5 rounded-xl bg-[#0b101b] hover:bg-[#111827] border border-slate-700 text-sm font-medium text-slate-100 transition-colors cursor-pointer"
          >
            Load {Math.min(PAGE_SIZE, filteredSkills.length - visibleSkills.length)} more skills
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filteredSkills.length)}
            className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-violet-300 transition-colors cursor-pointer"
          >
            Show all {filteredSkills.length}
          </button>
        </div>
      )}
    </div>
  );
};
