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
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-24 p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#0b101b] border border-slate-700/80 shadow-2xl shadow-black/60 overflow-hidden">
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-[#080c16]">
          <Search className="w-4 h-4 text-sky-400 mr-3 shrink-0" aria-hidden="true" />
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
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/70 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-slate-800/70">
          {results.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-400">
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
                  className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors group cursor-pointer ${
                    isActive ? 'bg-[#111827]' : 'hover:bg-[#111827]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-sm text-white group-hover:text-sky-400 truncate">
                        {skill.title || skill.name || skill.id}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md shrink-0 border ${
                          isUiUx
                            ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                            : 'bg-sky-500/10 text-sky-300 border-sky-500/25'
                        }`}
                      >
                        {isUiUx ? skill.domainLabel || 'UI/UX' : (skill.categories || ['General'])[0]}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {skill.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#080c16] border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">↵</kbd> Inspect</span>
            <span><kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Esc</kbd> Close</span>
          </div>
          <span className="tabular-nums">{results.length} shown</span>
        </div>
      </div>
    </div>
  );
};
