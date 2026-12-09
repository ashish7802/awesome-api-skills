import React from 'react';
import {
  Compass,
  Sparkles,
  Network,
  ShieldAlert,
  Bot,
  ArrowRight,
  Copy,
  Check,
  Layers,
  Search,
  Terminal,
  BookOpen,
} from 'lucide-react';
import { safeCopyText } from '../utils/skillFilters';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  onOpenSearch?: () => void;
  skillCount: number;
  uiUxCount: number;
  edgeCount: number;
  measuredSearchMs?: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenSearch,
  skillCount,
  uiUxCount,
  edgeCount,
  measuredSearchMs = 0.47,
}) => {
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const copyCommand = async (cmd: string) => {
    const ok = await safeCopyText(cmd);
    if (ok) {
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative pt-14 pb-10 overflow-hidden bg-grid-pattern border-b border-slate-800/60">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-sky-500/10 blur-[120px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[240px] bg-violet-500/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#0b101b] text-sky-300 border border-sky-500/25 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span>Deterministic API &amp; UI/UX Standard for AI Coding Agents</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.12]">
            Stop Guessing APIs &amp; UI.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-300 to-violet-400">
              Skills Your Agent Can Trust.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            <strong className="text-white font-semibold">{skillCount} schema-validated API skills</strong> and{' '}
            <strong className="text-violet-300 font-semibold">{uiUxCount} authentic UI/UX engineering skills</strong>{' '}
            packaged with anti-hallucination pitfalls, production checklists, and a connected knowledge graph.
          </p>

          {/* Prominent Command Search Trigger */}
          {onOpenSearch && (
            <div className="max-w-xl mx-auto mb-7">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#0b101b]/95 hover:bg-[#111827] border border-slate-700/80 hover:border-sky-400/60 text-left shadow-xl shadow-black/40 transition-all cursor-pointer group"
              >
                <span className="flex items-center gap-3 text-sm text-slate-400 group-hover:text-slate-200">
                  <Search className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Search {skillCount + uiUxCount} verified API &amp; UI/UX skills (e.g. stripe, wcag, mcp)...</span>
                </span>
                <kbd className="px-2 py-1 text-[11px] font-mono bg-slate-800 text-slate-300 rounded-md border border-slate-700 shrink-0">
                  ⌘K
                </kbd>
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              Browse {skillCount} API Skills
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('uiux')}
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 border border-violet-500/35 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Layers className="w-4 h-4 text-violet-300" />
              Explore {uiUxCount} UI/UX Skills
            </button>
            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-[#0b101b] hover:bg-[#111827] text-slate-200 border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              Skill Studio
            </button>
          </div>
        </div>
      </section>

      {/* Live Telemetry Strip */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-sky-500/40 transition-all text-left cursor-pointer group"
          >
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">API Specifications</span>
            <span className="font-mono text-3xl font-bold text-sky-400 mt-1.5 block tabular-nums group-hover:translate-x-0.5 transition-transform">
              {skillCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('uiux')}
            className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-violet-500/40 transition-all text-left cursor-pointer group"
          >
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">UI/UX Skills</span>
            <span className="font-mono text-3xl font-bold text-violet-400 mt-1.5 block tabular-nums group-hover:translate-x-0.5 transition-transform">
              {uiUxCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('graph')}
            className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-emerald-500/40 transition-all text-left cursor-pointer group"
          >
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Graph Edges</span>
            <span className="font-mono text-3xl font-bold text-emerald-400 mt-1.5 block tabular-nums group-hover:translate-x-0.5 transition-transform">
              {edgeCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('terminal')}
            className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-blue-500/40 transition-all text-left cursor-pointer group"
          >
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Index Lookup</span>
            <span className="font-mono text-3xl font-bold text-blue-400 mt-1.5 block tabular-nums group-hover:translate-x-0.5 transition-transform">
              {measuredSearchMs}ms
            </span>
          </button>
        </div>
      </section>

      {/* Terminal Showcase */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#05080f] shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 bg-[#0b101b] border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-slate-400">cli — awesome-api-skills</span>
            </div>
            <button
              type="button"
              onClick={() => copyCommand('node packages/cli/dist/bin.js validate')}
              className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 cursor-pointer transition-colors"
            >
              {copiedCmd ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCmd ? 'Copied' : 'Copy command'}</span>
            </button>
          </div>
          <div className="p-5 font-mono text-xs sm:text-sm text-slate-200 space-y-2.5 leading-relaxed overflow-x-auto">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-sky-400 font-bold select-none">$</span>
              <span>node packages/cli/dist/bin.js search &quot;embeddings vector rag&quot;</span>
            </div>
            <div className="text-emerald-400 font-semibold pl-4">
              ✔ Ranked matches via inverted token index:
            </div>
            <div className="pl-6 text-slate-300 space-y-1 text-xs">
              <div>• <span className="text-sky-300 font-semibold">chromadb</span> (code_example_tested) — Open-source AI-native vector database</div>
              <div>• <span className="text-sky-300 font-semibold">qdrant</span> (schema_validated) — Vector similarity search engine &amp; RAG pipelines</div>
              <div>• <span className="text-sky-300 font-semibold">weaviate</span> (schema_validated) — Hybrid semantic &amp; vector search database</div>
              <div>• <span className="text-sky-300 font-semibold">pinecone</span> (schema_validated) — Managed vector index for production RAG</div>
            </div>
            <div className="flex items-center gap-2 text-slate-300 pt-2">
              <span className="text-sky-400 font-bold select-none">$</span>
              <span>node packages/cli/dist/bin.js validate</span>
            </div>
            <div className="text-emerald-400 font-semibold pl-4">
              ✔ Strict Skill Validation — {skillCount} skills checked (0 errors across V-001 through V-009).
            </div>
          </div>
        </div>
      </section>

      {/* Capability Triad */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-rose-500/35 transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center mb-4">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Anti-Hallucination Pitfalls</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Documents vendor-specific traps: deprecated SDK methods, raw-body webhook signatures, and accessibility regressions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-violet-500/35 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-400 flex items-center justify-center mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Dedicated UI/UX Skills</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {uiUxCount} authentic UI/UX skills spanning design laws, GPU motion, WCAG 2.2 accessibility, responsive layouts, and tokens.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-emerald-500/35 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mb-4">
              <Bot className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Multi-Agent Ready</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Zero vendor lock-in. SKILL.md specs work directly with Claude Code, Cursor, Cline, Continue, Codex CLI, and Gemini CLI.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Workspace Jump Bar */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#0b101b] via-[#0e1526] to-[#080c16] border border-slate-800/90 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white mb-2">
              Ready to equip your AI coding agent?
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Inspect verified specifications, explore {edgeCount} dependency edges, or author your own <code className="text-sky-300">SKILL.md</code> in the interactive Studio.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('graph')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#111827] hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Network className="w-3.5 h-3.5 text-sky-400" />
              Knowledge Graph
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terminal')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#111827] hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              CLI Simulator
            </button>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#111827] hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-violet-400" />
              Spec &amp; Docs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
