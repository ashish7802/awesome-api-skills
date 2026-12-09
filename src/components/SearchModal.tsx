import React, { useState, useEffect, useMemo } from 'react';
import { Skill } from '../types';
import { rankSkillsForQuickSearch } from '../utils/skillFilters';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  skills: Skill[];
  onSelectSkill: (skill: Skill) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  skills,
  onSelectSkill,
}) => {
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const results = useMemo(() => rankSkillsForQuickSearch(skills, query, 16), [skills, query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setHighlightedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[highlightedIndex]) {
        e.preventDefault();
        onSelectSkill(results[highlightedIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, results, highlightedIndex, onSelectSkill]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search skills"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-2xl bg-[#0f172a] border border-[#1e293b] shadow-2xl overflow-hidden">
        <div className="flex items-center px-4 py-3 border-b border-[#1e293b] bg-[#0c121e]">
          <Search className="w-4 h-4 text-sky-400 mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Quick search ${skills.length} API & UI/UX skills...`}
            aria-label="Search API and UI/UX skills"
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-[#1e293b]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No matching skills found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((skill, idx) => {
              const isUiUx = skill.sourceKind === 'ui-ux';
              const isActive = idx === highlightedIndex;
              return (
                <button
                  key={`${skill.sourceKind || 'api'}-${skill.id}`}
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => {
                    onSelectSkill(skill);
                    onClose();
                  }}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors group ${
                    isActive ? 'bg-[#131d33]' : 'hover:bg-[#131d33]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-white group-hover:text-sky-400 truncate">
                        {skill.title || skill.name || skill.id}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                          isUiUx
                            ? 'bg-violet-500/15 text-violet-300 border border-violet-500/30'
                            : 'bg-[#1e293b] text-sky-300'
                        }`}
                      >
                        {isUiUx ? skill.domainLabel || 'UI/UX' : (skill.categories || ['General'])[0]}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {skill.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-[#0c121e] border-t border-[#1e293b] flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>↑↓ Navigate · Enter Inspect · Esc Close</span>
          <span>{results.length} shown</span>
        </div>
      </div>
    </div>
  );
};
