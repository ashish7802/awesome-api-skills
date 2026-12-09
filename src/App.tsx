import React, { useState, useEffect, useMemo } from 'react';
import rawData from './data/skillsData.json';
import rawUiUxData from './data/uiUxSkillsData.json';
import {
  Skill,
  GraphNode,
  GraphEdge,
  RecommendedStack,
  LearningPath,
  UiUxDomainSummary,
} from './types';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { SkillsCatalog } from './components/SkillsCatalog';
import { UiUxSkillsView } from './components/UiUxSkillsView';
import { PlaygroundView } from './components/PlaygroundView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { TerminalSimulator } from './components/TerminalSimulator';
import { DocumentationView } from './components/DocumentationView';
import { SkillDetailModal } from './components/SkillDetailModal';
import { SearchModal } from './components/SearchModal';

const apiSkills = (rawData.skills || []) as Skill[];
const uiUxSkills = (rawUiUxData.skills || []) as Skill[];
const uiUxDomains = (rawUiUxData.domains || []) as UiUxDomainSummary[];
const uiUxSubdomainCount = rawUiUxData.stats?.subdomainCount || 0;
const graphNodes = (rawData.graph?.nodes || []) as GraphNode[];
const graphEdges = (rawData.graph?.edges || []) as GraphEdge[];
const stacks = (rawData.stacks || []) as RecommendedStack[];
const learningPaths = (rawData.learningPaths || []) as LearningPath[];
const stats = rawData.stats || {};

const TAB_TITLES: Record<string, string> = {
  home: 'Awesome API Skills — Verified API & UI/UX Specifications',
  catalog: 'API Skills Catalog — Awesome API Skills',
  uiux: 'UI/UX Skills Directory — Awesome API Skills',
  playground: 'SKILL.md Studio — Awesome API Skills',
  graph: 'Knowledge Graph — Awesome API Skills',
  terminal: 'CLI Simulator — Awesome API Skills',
  docs: 'Documentation — Awesome API Skills',
};

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  const allSearchableSkills = useMemo(() => [...apiSkills, ...uiUxSkills], []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.title = TAB_TITLES[activeTab] || TAB_TITLES.home;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleSelectSkillById = (skillId: string) => {
    const normalized = skillId.toLowerCase();
    const found = allSearchableSkills.find(
      (s) =>
        s.id.toLowerCase() === normalized ||
        s.name?.toLowerCase() === normalized ||
        s.title?.toLowerCase() === normalized
    );
    if (found) {
      setSelectedSkill(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-[#f8fafc]">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSearch={() => setSearchOpen(true)}
        skillCount={apiSkills.length}
        uiUxCount={uiUxSkills.length}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={setActiveTab}
            skillCount={apiSkills.length}
            uiUxCount={uiUxSkills.length}
            edgeCount={graphEdges.length}
            measuredSearchMs={
              typeof (stats as Record<string, unknown>)?.measuredSearchMs === 'number'
                ? ((stats as Record<string, unknown>).measuredSearchMs as number)
                : 0.27
            }
          />
        )}

        {activeTab === 'catalog' && (
          <SkillsCatalog
            skills={apiSkills}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
          />
        )}

        {activeTab === 'uiux' && (
          <UiUxSkillsView
            skills={uiUxSkills}
            domains={uiUxDomains}
            subdomainCount={uiUxSubdomainCount}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
          />
        )}

        {activeTab === 'playground' && <PlaygroundView />}

        {activeTab === 'graph' && (
          <KnowledgeGraphView
            nodes={graphNodes}
            edges={graphEdges}
            stacks={stacks}
            learningPaths={learningPaths}
            stats={stats}
            onSelectSkillById={handleSelectSkillById}
          />
        )}

        {activeTab === 'terminal' && (
          <TerminalSimulator
            skills={apiSkills}
            uiUxCount={uiUxSkills.length}
            edgeCount={graphEdges.length}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
          />
        )}

        {activeTab === 'docs' && (
          <DocumentationView
            skillCount={apiSkills.length}
            uiUxCount={uiUxSkills.length}
            edgeCount={graphEdges.length}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e293b] bg-[#0c121e] py-6 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>
              Awesome API Skills — {apiSkills.length} API &amp; {uiUxSkills.length} UI/UX Verified
              SKILL.md Specifications
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className="hover:text-sky-400 transition-colors cursor-pointer"
            >
              API Catalog
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('uiux')}
              className="hover:text-sky-400 transition-colors cursor-pointer"
            >
              UI/UX Skills
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('playground')}
              className="hover:text-sky-400 transition-colors cursor-pointer"
            >
              Studio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('graph')}
              className="hover:text-sky-400 transition-colors cursor-pointer"
            >
              Knowledge Graph
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('docs')}
              className="hover:text-sky-400 transition-colors cursor-pointer"
            >
              SKILL.md Spec
            </button>
          </nav>
        </div>
      </footer>

      {/* Skill Detail Modal */}
      <SkillDetailModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onSelectSkill={handleSelectSkillById}
      />

      {/* Unified Quick Search Modal (API + UI/UX Skills) */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        skills={allSearchableSkills}
        onSelectSkill={(skill) => setSelectedSkill(skill)}
      />
    </div>
  );
}

export default App;
