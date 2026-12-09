import React, { useState } from 'react';
import { BookOpen, Terminal, Code, Database, ShieldCheck, Cpu, FileSpreadsheet } from 'lucide-react';

interface DocumentationViewProps {
  skillCount: number;
  uiUxCount?: number;
  edgeCount: number;
}

export const DocumentationView: React.FC<DocumentationViewProps> = ({
  skillCount,
  uiUxCount = 0,
  edgeCount,
}) => {
  const [activeDoc, setActiveDoc] = useState<string>('overview');

  const docs = [
    { id: 'overview', title: 'Overview', icon: BookOpen },
    { id: 'specification', title: 'SKILL.md v1.0 Spec', icon: FileSpreadsheet },
    { id: 'cli', title: 'CLI Reference', icon: Terminal },
    { id: 'sdk', title: 'SDK Guide', icon: Code },
    { id: 'validator', title: 'Validation Engine', icon: ShieldCheck },
    { id: 'registry', title: 'Registry & Graph', icon: Database },
    { id: 'generator', title: 'Generator & Exporters', icon: Cpu },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation (Horizontal scroll on mobile, sticky sidebar on desktop) */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 px-3 hidden lg:block">
              Guide &amp; Tooling
            </span>
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {docs.map((doc) => {
                const Icon = doc.icon;
                const isActive = activeDoc === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setActiveDoc(doc.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 border ${
                      isActive
                        ? 'bg-sky-500/15 text-sky-400 border-sky-500/30 font-semibold'
                        : 'bg-[#0b101b] lg:bg-transparent text-slate-400 border-slate-800/80 lg:border-transparent hover:text-white hover:bg-[#0b101b]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{doc.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 p-6 sm:p-8 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-6 text-slate-300 leading-relaxed">
          {activeDoc === 'overview' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                Overview
              </h1>
              <p>
                Stop AI from guessing APIs and frontend standards. This repository ships{' '}
                <strong className="text-white">{skillCount} schema-validated API skills</strong> in{' '}
                <code className="text-sky-400">/skills</code> and{' '}
                <strong className="text-violet-300">{uiUxCount} authentic UI/UX skills</strong> in{' '}
                <code className="text-violet-300">/ui-ux-skills</code> — deterministic markdown packages that coding agents ingest directly to avoid deprecated APIs, inaccessible markup, and layout regressions.
              </p>

              <h2 className="text-xl font-bold text-white pt-2">Why Structured Skills?</h2>
              <p>
                LLMs are regularly trained on outdated API documentation and legacy CSS patterns. When asking an agent to write code for modern SDKs or WCAG 2.2 AA interfaces, models frequently invent deprecated parameters or skip focus management and responsive edge cases.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#060911] border border-slate-800/80">
                  <h4 className="font-bold text-sky-400 text-sm mb-1">Exact Signatures</h4>
                  <p className="text-xs text-slate-400">Up-to-date import paths, CSS specs, ARIA patterns, and environment variable names.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#060911] border border-slate-800/80">
                  <h4 className="font-bold text-rose-400 text-sm mb-1">Critical AI Pitfalls</h4>
                  <p className="text-xs text-slate-400">Explicit warnings against known LLM hallucinations and breaking production patterns.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#060911] border border-slate-800/80">
                  <h4 className="font-bold text-emerald-400 text-sm mb-1">Production Checklists</h4>
                  <p className="text-xs text-slate-400">Step-by-step verification items before shipping code to production.</p>
                </div>
              </div>

              <h2 className="text-xl font-bold text-white pt-2">Supported AI Coding Agents</h2>
              <ul className="space-y-2 list-disc pl-5 text-sm">
                <li><strong className="text-white">Cursor:</strong> Reference in <code className="text-sky-400">.cursorrules</code> or prompt <code className="text-sky-400">@skills/&lt;skill-name&gt;/SKILL.md</code></li>
                <li><strong className="text-white">Claude Code:</strong> Include in <code className="text-sky-400">CLAUDE.md</code> or load via context</li>
                <li><strong className="text-white">Cline:</strong> Place inside <code className="text-sky-400">.cline/skills/</code> or workspace instructions</li>
                <li><strong className="text-white">Continue:</strong> Configure under <code className="text-sky-400">.continue/config.json</code> context providers</li>
              </ul>
            </div>
          )}

          {activeDoc === 'specification' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                SKILL.md v1.0 Specification
              </h1>
              <p>
                Every skill in this repository follows the open <code className="text-sky-400">SKILL.md v1.0</code> specification across both the API catalog (<code className="text-sky-400">skills/</code>) and the dedicated UI/UX directory (<code className="text-violet-300">ui-ux-skills/</code>).
              </p>

              <h2 className="text-xl font-bold text-white">Directory Layout</h2>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto">
{`skills/stripe/
├── SKILL.md       # Primary agent context and implementation patterns
├── metadata.json  # Machine-readable schema metadata
├── examples/      # Tested TypeScript, Python, and Go snippets
└── prompts/       # Agent system prompt templates

ui-ux-skills/
├── 01-design-principles/    # Gestalt, Laws of UX, Typography, Color, Grids
├── 02-modern-interfaces/    # Bento, Command Palettes, Tables, Modals, States
├── 03-animations-motion/    # GPU Transforms, View Transitions, Scroll-Driven, FLIP
├── 04-interactions-micro/   # Keyboard UX, Forms, Optimistic UI, Gestures
├── 05-accessibility-a11y/   # WCAG 2.2 AA/AAA, WAI-ARIA APG, Screen Readers
├── 06-responsive-adaptive/  # Container Queries, Fluid Scales, Safe Areas, RTL
├── 07-advanced-frontend/    # @layer, :has(), Anchor Positioning, CWV, Concurrent UI
└── 08-ux-research-systems/  # W3C Design Tokens, Component APIs, Testing, UX Metrics`}
              </pre>

              <h2 className="text-xl font-bold text-white">Required Metadata Schema</h2>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-sky-300 overflow-x-auto">
{`{
  "id": "stripe",
  "name": "stripe",
  "version": "1.0.0",
  "description": "Financial infrastructure platform for the internet.",
  "categories": ["Payments", "Commerce"],
  "tags": ["stripe", "payments", "webhooks"],
  "sdkLanguages": ["typescript", "python"],
  "authType": "api_key",
  "license": "MIT",
  "official": false,
  "verified": false,
  "verificationTier": "schema_validated",
  "documentationSource": "https://stripe.com/docs/api",
  "supportedAgents": ["cursor", "claude-code", "cline", "continue"],
  "lastVerified": "2026-11-18"
}`}
              </pre>
            </div>
          )}

          {activeDoc === 'cli' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                CLI Reference
              </h1>
              <p>
                Search, validate, and inspect skills locally using the built-in CLI or serverless API routes.
              </p>

              <h2 className="text-lg font-bold text-white">Search Skills</h2>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto">
{`node packages/cli/dist/bin.js search stripe
node packages/cli/dist/bin.js search database --json`}
              </pre>

              <h2 className="text-lg font-bold text-white">Validate All Skills</h2>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto">
{`node packages/cli/dist/bin.js validate`}
              </pre>

              <h2 className="text-lg font-bold text-white">Doctor &amp; Environment Health</h2>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto">
{`node packages/cli/dist/bin.js doctor`}
              </pre>
            </div>
          )}

          {activeDoc === 'sdk' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                SDK Guide (@awesome-api-skills/sdk)
              </h1>
              <p>
                The <code className="text-sky-400">@awesome-api-skills/sdk</code> package provides programmatic access for embedding skill management, lifecycle hooks, and validation events into custom developer tooling.
              </p>
              <pre className="p-4 rounded-xl bg-[#060911] border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto">
{`import { SDKCore, DefaultLogger, DefaultEventBus } from '@awesome-api-skills/sdk';

const sdk = new SDKCore();

sdk.events.on('PluginLoaded', (event) => {
  console.log(\`Loaded skill plugin: \${event.data.name}\`);
});`}
              </pre>
            </div>
          )}

          {activeDoc === 'validator' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                Validation Engine (@awesome-api-skills/validator)
              </h1>
              <p>
                Enforces structural, schema, and anti-hallucination trust integrity across all {skillCount} skills.
              </p>
              <ul className="space-y-2 text-sm list-disc pl-5">
                <li><strong className="text-white">V-001 (MetadataPresenceRule):</strong> Ensures <code className="text-sky-400">metadata.json</code> exists and parses cleanly.</li>
                <li><strong className="text-white">V-002 (SkillMarkdownPresenceRule):</strong> Verifies <code className="text-sky-400">SKILL.md</code> exists and is non-empty.</li>
                <li><strong className="text-white">V-003 (LastVerifiedMetadataRule):</strong> Enforces ISO date format and requires <code className="text-sky-400">verificationTier: &quot;officially_maintained&quot;</code> whenever <code className="text-sky-400">official: true</code>.</li>
                <li><strong className="text-white">V-004 (MetadataSchemaValidationRule):</strong> Strict zero-backfill Ajv JSON Schema check and directory-name/ID parity.</li>
                <li><strong className="text-white">V-005 (SkillMarkdownStructureRule):</strong> Enforces H1 heading, code examples, and rejects placeholder relationship stubs.</li>
                <li><strong className="text-white">V-006 (SkillReferenceIntegrityRule):</strong> Catches duplicate relationships, broken <code className="text-sky-400">relatedSkills</code>, and broken relative markdown links.</li>
                <li><strong className="text-white">V-007 (SecurityHygieneRule):</strong> Flags live secrets, prompt-injection directives, and unsafe shell pipes.</li>
                <li><strong className="text-white">V-008 &amp; V-009 (DeprecatedApiPatternRule / ExampleQualityRule):</strong> Warns on retired model IDs and stub-only <code className="text-sky-400">examples/</code> folders.</li>
              </ul>
            </div>
          )}

          {activeDoc === 'registry' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                Registry &amp; Knowledge Graph
              </h1>
              <p>
                The registry maintains metadata, category indexes, and dependency relationships for all <strong className="text-white">{skillCount} skills</strong> and <strong className="text-white">{edgeCount} directed graph edges</strong>.
              </p>
              <p className="text-sm">
                Serverless API endpoints are exposed at <code className="text-sky-400">/api/skills</code>, <code className="text-sky-400">/api/search</code>, and <code className="text-sky-400">/api/validate</code> for programmatic consumption on Vercel.
              </p>
            </div>
          )}

          {activeDoc === 'generator' && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-slate-800/80 pb-4">
                Generator &amp; Exporters
              </h1>
              <p>
                Transforms raw skill metadata and markdown into agent-specific formats:
              </p>
              <ul className="space-y-2 text-sm list-disc pl-5">
                <li><strong className="text-white">Cursor Rules:</strong> Generates <code className="text-sky-400">.cursorrules</code> context blocks.</li>
                <li><strong className="text-white">Claude Code:</strong> Formats unified project references for <code className="text-sky-400">CLAUDE.md</code>.</li>
                <li><strong className="text-white">Static Search Index:</strong> Precomputes inverted token indexes for sub-16ms lookup.</li>
              </ul>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
