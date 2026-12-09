import React, { useState, useMemo } from 'react';
import { Skill } from '../types';
import { filterApiSkills, safeCopyText } from '../utils/skillFilters';
import { Search, X, Filter, Bot, ArrowRight, Sparkles, Check, Copy } from 'lucide-react';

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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1e293b] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            API Skills Catalog
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-1">
            Explore <strong className="text-slate-200">{skills.length} strictly schema-validated skill specifications</strong> with transparent verification tiers for AI coding agents.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-[#0f172a] px-3.5 py-2 rounded-lg border border-[#1e293b] self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>
            Showing <strong className="text-white">{filteredSkills.length}</strong> of {skills.length} skills
          </span>
        </div>
      </div>

      {/* Search & Agent Filter Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Search Input */}
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by API name, tag, category, or language (e.g., stripe, mcp, rag)..."
            aria-label="Search API skills"
            className="w-full pl-10 pr-10 py-2.5 bg-[#0f172a] border border-[#1e293b] focus:border-sky-400 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Agent Compatibility Filter */}
        <div className="lg:col-span-5 flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1 shrink-0 mr-1">
            <Bot className="w-3.5 h-3.5 text-sky-400" /> Agent:
          </span>
          {agents.map((ag) => (
            <button
              key={ag}
              type="button"
              onClick={() => setSelectedAgent(ag)}
              aria-pressed={selectedAgent === ag}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all shrink-0 border whitespace-nowrap ${
                selectedAgent === ag
                  ? 'bg-sky-500/15 text-sky-400 border-sky-500/40 font-semibold'
                  : 'bg-[#0f172a] text-slate-400 border-[#1e293b] hover:text-slate-200'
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
            className={`w-full lg:w-auto flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border transition-all whitespace-nowrap ${
              onlyNewOrPitfalls
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-semibold'
                : 'bg-[#0f172a] text-slate-400 border-[#1e293b] hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Enhanced Pitfalls</span>
          </button>
        </div>
      </div>

      {/* Category Filter Row */}
      <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-2 md:pb-0 no-scrollbar">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          aria-pressed={selectedCategory === 'All'}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 border whitespace-nowrap ${
            selectedCategory === 'All'
              ? 'bg-sky-500/15 text-sky-400 border-sky-400 font-semibold shadow-sm shadow-sky-500/10'
              : 'bg-[#0f172a] text-slate-400 border-[#1e293b] hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          All ({skills.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            type="button"
            onClick={() => setSelectedCategory(cat.name)}
            aria-pressed={selectedCategory === cat.name}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 border whitespace-nowrap ${
              selectedCategory === cat.name
                ? 'bg-sky-500/15 text-sky-400 border-sky-400 font-semibold shadow-sm shadow-sky-500/10'
                : 'bg-[#0f172a] text-slate-400 border-[#1e293b] hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      {/* Skills Responsive Grid */}
      {filteredSkills.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#0f172a] border border-[#1e293b] space-y-3">
          <Filter className="w-8 h-8 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No matching API skills found</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Try clearing your search filter or switching to a broader category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedAgent('All');
              setOnlyNewOrPitfalls(false);
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-sky-500 text-white hover:bg-sky-400 transition-colors"
          >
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
                className="group relative flex flex-col justify-between p-4 rounded-xl bg-[#0f172a] hover:bg-[#131d33] border border-[#1e293b] hover:border-sky-500/60 transition-all duration-150 shadow-md hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectSkill(skill)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
                >
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="font-mono font-bold text-base text-white truncate group-hover:text-sky-400 transition-colors">
                      {skill.name || skill.id}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase shrink-0 ${
                        isCodeTested
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : isDocChecked
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-slate-800 text-slate-300'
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
                      />
                      {tierLabel}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 line-clamp-2 mb-3.5 leading-relaxed">
                    {skill.description || 'Schema-validated API skill specification for AI coding agents.'}
                  </p>

                  {/* Clean Metadata Row */}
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
                        <span className="text-emerald-400">p50 {skill.benchmarks.p50LatencyMs}ms</span>
                      </>
                    )}
                  </div>
                </button>

                {/* Card Footer */}
                <div className="pt-2.5 border-t border-[#1e293b] flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={(e) => handleCopyQuick(e, skill)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-sky-400 transition-colors"
                    title="Copy SKILL.md"
                  >
                    {copiedId === skill.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy SKILL.md</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-400 font-semibold hover:text-sky-300 transition-transform"
                  >
                    Inspect <ArrowRight className="w-3 h-3" />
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
