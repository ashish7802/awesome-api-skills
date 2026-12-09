import React from 'react';
import { Sparkles, Terminal, Compass, Network, BookOpen, Search, Layers } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSearch: () => void;
  skillCount: number;
  uiUxCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  skillCount,
  uiUxCount,
}) => {
  const navItems = [
    { id: 'home', label: 'Overview', mobileLabel: 'Home', icon: null },
    { id: 'catalog', label: 'API Skills', mobileLabel: 'API', icon: Compass },
    { id: 'uiux', label: 'UI/UX Skills', mobileLabel: 'UI/UX', icon: Layers },
    { id: 'playground', label: 'Studio', mobileLabel: 'Studio', icon: Sparkles },
    { id: 'graph', label: 'Graph', mobileLabel: 'Graph', icon: Network },
    { id: 'terminal', label: 'CLI', mobileLabel: 'CLI', icon: Terminal },
    { id: 'docs', label: 'Docs', mobileLabel: 'Docs', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#060911]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 text-left shrink-0 rounded-lg cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400/30 via-blue-500/20 to-violet-500/30 p-[1px] shadow-sm shadow-sky-500/10 group-hover:shadow-sky-500/25 transition-shadow shrink-0">
            <div className="w-full h-full bg-[#0b101b] rounded-[11px] flex items-center justify-center">
              <svg className="w-5 h-5 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-white whitespace-nowrap">
                Awesome <span className="text-sky-400">API Skills</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                v1.0.0
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono hidden xl:block whitespace-nowrap tabular-nums">
              {skillCount} API · {uiUxCount} UI/UX verified specs
            </p>
          </div>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[#0b101b] border border-slate-800/80 text-xs lg:text-sm font-medium whitespace-nowrap">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isUiUx = item.id === 'uiux';
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? isUiUx
                      ? 'text-violet-200 bg-violet-500/15 border border-violet-500/30 font-semibold shadow-sm'
                      : 'text-sky-300 bg-sky-500/15 border border-sky-500/30 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive
                        ? isUiUx
                          ? 'text-violet-300'
                          : 'text-sky-400'
                        : isUiUx
                          ? 'text-violet-400/70'
                          : ''
                    }`}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2.5 px-3 py-1.5 text-xs text-slate-300 bg-[#0b101b] hover:bg-[#111827] border border-slate-800 hover:border-sky-500/40 rounded-xl transition-all cursor-pointer whitespace-nowrap"
            title="Search skills (Ctrl+K / Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="hidden sm:inline text-slate-400">Quick search...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-slate-800/90 text-slate-300 rounded border border-slate-700">
              ⌘K
            </kbd>
          </button>

          <a
            href="https://github.com/ashish7802/awesome-api-skills"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-white bg-[#0b101b] hover:bg-[#111827] rounded-xl transition-colors border border-slate-800 hover:border-slate-700"
            aria-label="GitHub Repository"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Mobile navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden flex items-center justify-between gap-1 border-t border-slate-800/80 bg-[#080c16] px-2 py-2 overflow-x-auto text-xs font-medium no-scrollbar"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? item.id === 'uiux'
                    ? 'text-violet-200 font-semibold bg-violet-500/15 border border-violet-500/30'
                    : 'text-sky-300 font-semibold bg-sky-500/15 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {item.mobileLabel}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
