export interface SkillRelationship {
  target: string;
  type: string;
}

export interface SkillExample {
  filename: string;
  content: string;
}

export interface SkillPrompt {
  filename: string;
  content: string;
}

export interface SkillBenchmarks {
  p50LatencyMs: number;
  p99LatencyMs: number;
  throughput: string;
  rateLimit: string;
  slaUptime: string;
  protocol: string;
  benchmarkWorkload: string;
  benchmarkSource: string;
  measuredParseMs: number;
  measuredValidationMs: number;
  skillMdBytes: number;
  metadataBytes: number;
  estimatedContextTokens: number;
  graphOutDegree: number;
  graphInDegree: number;
  totalGraphDegree: number;
  examplesCount: number;
}

export type SkillSourceKind = 'api' | 'ui-ux';

export type SkillDifficulty = 'Foundational' | 'Intermediate' | 'Advanced';

export interface Skill {
  id: string;
  name: string;
  title?: string;
  version?: string;
  description?: string;
  categories: string[];
  languages?: string[];
  author?: string;
  license?: string;
  links?: Record<string, string | undefined>;
  schemaVersion?: string;
  validationStatus?: string;
  maintainer?: string;
  lastUpdated?: string;
  documentationSource?: string;
  supportedAgents?: string[];
  compatibility?: string;
  lastVerified?: string;
  verificationTier?: string;
  official?: boolean;
  verified?: boolean;
  authType?: string;
  tags?: string[];
  pitfalls?: string[];
  checklist?: string[];
  relationships?: SkillRelationship[];
  relatedSkills?: string[];
  learningLevel?: string;
  useCases?: string[];
  deploymentTargets?: string[];
  ecosystem?: string;
  skillMd?: string;
  examples?: SkillExample[];
  prompts?: SkillPrompt[];
  benchmarks?: SkillBenchmarks;
  // Optional UI/UX Skills Directory fields
  sourceKind?: SkillSourceKind;
  domain?: string;
  domainLabel?: string;
  subdomain?: string;
  difficulty?: SkillDifficulty;
  standards?: string[];
  relativePath?: string;
}

export interface UiUxDomainSummary {
  id: string;
  label: string;
  description: string;
  count: number;
  subdomains: string[];
}

export interface UiUxCatalogPayload {
  skills: Skill[];
  domains: UiUxDomainSummary[];
  stats: {
    totalSkills: number;
    domainCount: number;
    subdomainCount: number;
    lastGenerated: string;
  };
}

export interface GraphNode {
  id: string;
  label?: string;
  categories?: string[];
  ecosystem?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
}

export interface RecommendedStack {
  name: string;
  stack: string[];
}

export interface LearningPath {
  name: string;
  path: string[];
}

export interface Diagnostic {
  rule: string;
  category: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  suggestion: string;
}
