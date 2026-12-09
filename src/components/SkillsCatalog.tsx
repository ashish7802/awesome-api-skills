import React, { useState, useMemo } from 'react';
import { Skill } from '../types';
import { filterApiSkills, safeCopyText } from '../utils/skillFilters';
import { Search, X, Filter, Bot, ArrowRight, Sparkles, Check, Copy, Compass, RotateCcw } from 'lucide-react';

interface SkillsCatalogProps {
  skills: Skill[];
  onSelectSkill: (skill: Skill) => void;
}

export const SkillsCatalog: React.FC<SkillsCatalogProps> = ({ skills, onSelectSkill }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAgent, setSelectedAgent] = useState('All');
  const [onlyNewOrPitfalls, setOnlyNewOrPitfalls] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    skills.forEach((s) => {
      (s.categories || ['General']).forEach((c) => {
        counts[c] = (counts[c] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [skills]);

  const agents = ['All', 'cursor', 'claude-code', 'cline', 'continue', 'codex-cli', 'gemini-cli'];

  const filteredSkills = useMemo(
    () =>
      filterApiSkills(skills, {
        query: searchQuery,
        category: selectedCategory,
        agent: selectedAgent,
        onlyEnhancedPitfalls: onlyNewOrPitfalls,
      }),
    [skills, searchQuery, selectedCategory, selectedAgent, onlyNewOrPitfalls]
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'All' ||
    selectedAgent !== 'All' ||
    onlyNewOrPitfalls;

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedAgent('All');
    setOnlyNewOrPitfalls(false);
  };

  const handleCopyQuick = async (e: React.MouseEvent, skill: Skill) => {
    e.stopPropagation();
    const content = skill.skillMd || `# ${skill.name}\n\n${skill.description || ''}`;
    const ok = await safeCopyText(content);
    if (ok) {
      setCopiedId(skill.id);
      setTimeout(() => setCopiedId((curr) => (curr === skill.id ? null : curr)), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Directory: skills/</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            API Skills Catalog
          </h1>
          <p className="text-sm sm:text-base text-slate-400">
            Explore <strong className="text-slate-200">{skills.length} schema-validated skill specifications</strong> with transparent verification tiers for AI coding agents.
          </p>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs text-slate-400 bg-[#0b101b] px-3.5 py-2 rounded-xl border border-slate-800/80 self-start md:self-auto shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span role="status" aria-live="polite" className="tabular-nums">
            Showing <strong className="text-white">{filteredSkills.length}</strong> of {skills.length}
          </span>
        </div>
      </div>

      {/* Search & Agent Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="lg:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search API name, tag, category, or SDK (e.g., stripe, mcp, rag)..."
              aria-label="Search API skills"
              className="w-full pl-10 pr-9 py-2.5 bg-[#060911] border border-slate-800 focus:border-sky-400/70 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Agent Compatibility Filter */}
          <div className="lg:col-span-6 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1 shrink-0 mr-1">
              <Bot className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" /> Agent:
            </span>
            {agents.map((ag) => (
              <button
                key={ag}
                type="button"
                onClick={() => setSelectedAgent(ag)}
                aria-pressed={selectedAgent === ag}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors shrink-0 border whitespace-nowrap cursor-pointer ${
                  selectedAgent === ag
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/40 font-semibold'
                    : 'bg-[#060911] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {ag}
              </button>
            ))}
          </div>

          {/* Rich Pitfalls Filter Toggle */}
          <div className="lg:col-span-2 flex justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => setOnlyNewOrPitfalls(!onlyNewOrPitfalls)}
              aria-pressed={onlyNewOrPitfalls}
              className={`w-full lg:w-auto flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap cursor-pointer ${
                onlyNewOrPitfalls
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-semibold'
                  : 'bg-[#060911] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Enhanced Pitfalls</span>
            </button>
          </div>
        </div>

        {/* Category Filter Row */}
        <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-1 md:pb-0 no-scrollbar pt-1 border-t border-slate-800/60">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shrink-0 border whitespace-nowrap cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/40 font-semibold'
                : 'bg-[#060911] text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All <span className="ml-1 text-slate-500 tabular-nums">({skills.length})</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              aria-pressed={selectedCategory === cat.name}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shrink-0 border whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-sky-500/15 text-sky-300 border-sky-500/40 font-semibold'
                  : 'bg-[#060911] text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {cat.name} <span className="ml-1 text-slate-500 tabular-nums">({cat.count})</span>
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-medium px-2 py-1 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Skills Responsive Grid */}
      {filteredSkills.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-3">
          <Filter className="w-8 h-8 text-slate-500 mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-white">No matching API skills found</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Try clearing your search filter or switching to a broader category.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => {
            const isCodeTested = skill.verificationTier === 'code_example_tested';
            const isDocChecked = skill.verificationTier === 'documentation_checked';
            const tierLabel = isCodeTested
              ? 'code tested'
              : isDocChecked
                ? 'docs checked'
                : 'schema ok';
            return (
              <article
                key={skill.id}
                className="group relative flex flex-col justify-between p-4 rounded-2xl bg-[#0b101b] hover:bg-[#111827] border border-slate-800/80 hover:border-sky-500/50 transition-all duration-150 shadow-sm hover:shadow-lg hover:shadow-sky-500/5"
              >
                <button
                  type="button"
                  onClick={() => onSelectSkill(skill)}
                  className="text-left rounded-lg cursor-pointer"
                >
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h2 className="font-mono font-bold text-base text-white truncate group-hover:text-sky-400 transition-colors">
                      {skill.name || skill.id}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold uppercase shrink-0 border ${
                        isCodeTested
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                          : isDocChecked
                            ? 'bg-sky-500/10 text-sky-300 border-sky-500/25'
                            : 'bg-slate-800/80 text-slate-300 border-slate-700/70'
                      }`}
                      title={`verificationTier: ${skill.verificationTier || 'schema_validated'}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isCodeTested
                            ? 'bg-emerald-400'
                            : isDocChecked
                              ? 'bg-sky-400'
                              : 'bg-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      {tierLabel}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 line-clamp-2 mb-3.5 leading-relaxed">
                    {skill.description || 'Schema-validated API skill specification for AI coding agents.'}
                  </p>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-slate-400 mb-4">
                    <span className="text-sky-300">{(skill.categories || ['General'])[0]}</span>
                    {skill.languages && skill.languages.length > 0 && (
                      <>
                        <span className="text-slate-600">·</span>
                        <span>{skill.languages.slice(0, 2).join(', ')}</span>
                      </>
                    )}
                    {skill.benchmarks && skill.benchmarks.p50LatencyMs > 0 && (
                      <>
                        <span className="text-slate-600">·</span>
                        <span className="text-emerald-400 tabular-nums">p50 {skill.benchmarks.p50LatencyMs}ms</span>
                      </>
                    )}
                  </div>
                </button>

                {/* Card Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={(e) => handleCopyQuick(e, skill)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                    title="Copy SKILL.md"
                  >
                    {copiedId === skill.id ? (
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
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-400 font-semibold hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    Inspect <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
