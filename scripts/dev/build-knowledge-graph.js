const fs = require('fs');
const path = require('path');

const skillsDir = path.join(__dirname, '../..', 'skills');
const registryDir = path.join(__dirname, '../..', 'registry');
if (!fs.existsSync(registryDir)) fs.mkdirSync(registryDir, { recursive: true });

const skillDirs = fs
  .readdirSync(skillsDir)
  .filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
  .sort();

const idSet = new Set(skillDirs);
const nodes = [];
const edges = [];
const edgeKeySet = new Set();
const edgeTypes = new Set();
const categoriesMap = {};
const ecosystemMap = {};

for (const skill of skillDirs) {
  const metaPath = path.join(skillsDir, skill, 'metadata.json');
  if (!fs.existsSync(metaPath)) continue;

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const skillId = meta.id || skill;

  nodes.push({
    id: skillId,
    label: meta.displayName || meta.name || skillId,
    categories: meta.categories || [],
    ecosystem: meta.ecosystem || 'various',
    verificationTier: meta.verificationTier || 'unverified',
  });

  (meta.categories || []).forEach((cat) => {
    if (!categoriesMap[cat]) categoriesMap[cat] = [];
    categoriesMap[cat].push(skillId);
  });

  const eco = meta.ecosystem || 'various';
  if (!ecosystemMap[eco]) ecosystemMap[eco] = [];
  ecosystemMap[eco].push(skillId);

  const addEdge = (targetRaw, typeRaw) => {
    const target = String(targetRaw || '').toLowerCase();
    const type = String(typeRaw || 'related_to');
    if (!target || target === skillId || !idSet.has(target)) return;
    const key = `${skillId}->${target}:${type}`;
    if (edgeKeySet.has(key)) return;
    edgeKeySet.add(key);
    edges.push({ source: skillId, target, type });
    edgeTypes.add(type);
  };

  if (Array.isArray(meta.relationships) && meta.relationships.length > 0) {
    meta.relationships.forEach((rel) => addEdge(rel.target, rel.type));
  } else if (Array.isArray(meta.relatedSkills)) {
    meta.relatedSkills.forEach((rel) => addEdge(rel, 'related_to'));
  }
}

// 1. Graph JSON
const graphData = { nodes, edges };
fs.writeFileSync(path.join(registryDir, 'graph.json'), JSON.stringify(graphData, null, 2) + '\n');

// 2. Technology Categories
fs.writeFileSync(
  path.join(registryDir, 'technology-categories.json'),
  JSON.stringify(categoriesMap, null, 2) + '\n',
);

// 3. Ecosystem Map
fs.writeFileSync(
  path.join(registryDir, 'ecosystem-map.json'),
  JSON.stringify(ecosystemMap, null, 2) + '\n',
);

// 4. Learning Paths
const learningPaths = [
  {
    name: 'Modern React & AI Fullstack',
    path: ['react', 'nextjs', 'zod', 'vercel-ai-sdk', 'supabase-ssr', 'vercel'],
  },
  {
    name: 'Production LLM & Observability',
    path: ['openai-responses', 'openrouter', 'chromadb', 'langfuse', 'opentelemetry'],
  },
  {
    name: 'Cloudflare Edge Native',
    path: ['hono', 'cloudflare-workers', 'cloudflare-d1', 'cloudflare-r2', 'drizzle'],
  },
  {
    name: 'Kubernetes DevSecOps',
    path: ['docker', 'kubernetes', 'helm', 'argo-cd', 'prometheus', 'grafana'],
  },
];
fs.writeFileSync(
  path.join(registryDir, 'learning-paths.json'),
  JSON.stringify(learningPaths, null, 2) + '\n',
);

// 5. Recommended Stacks
const recommendedStacks = [
  {
    name: 'AI Agent & RAG Stack',
    stack: ['openai-responses', 'chromadb', 'langfuse', 'vercel-ai-sdk', 'nextjs'],
  },
  {
    name: 'AWS Serverless AI',
    stack: ['aws-lambda', 'aws-bedrock', 'aws-dynamodb', 'aws-s3'],
  },
  {
    name: 'Enterprise B2B SaaS',
    stack: ['nextjs', 'workos', 'stripe', 'linear', 'resend'],
  },
  {
    name: 'Edge Serverless',
    stack: ['hono', 'cloudflare-workers', 'cloudflare-r2', 'upstash-redis'],
  },
  {
    name: 'Voice AI Pipeline',
    stack: ['deepgram', 'openai-responses', 'elevenlabs', 'twilio'],
  },
];
fs.writeFileSync(
  path.join(registryDir, 'recommended-stacks.json'),
  JSON.stringify(recommendedStacks, null, 2) + '\n',
);

// 6. Graph Statistics & Health (synchronized!)
const numNodes = nodes.length;
const numEdges = edges.length;
const density = numNodes > 1 ? numEdges / (numNodes * (numNodes - 1)) : 0;

const adjList = {};
const degree = {};
nodes.forEach((n) => {
  adjList[n.id] = new Set();
  degree[n.id] = 0;
});
edges.forEach((e) => {
  if (adjList[e.source] && adjList[e.target]) {
    adjList[e.source].add(e.target);
    adjList[e.target].add(e.source);
    degree[e.source]++;
    degree[e.target]++;
  }
});

let largestComponent = 0;
let connectedComponentsCount = 0;
const visited = new Set();
for (const node of nodes) {
  if (!visited.has(node.id)) {
    connectedComponentsCount++;
    let size = 0;
    const queue = [node.id];
    visited.add(node.id);
    while (queue.length > 0) {
      const curr = queue.shift();
      size++;
      for (const neighbor of adjList[curr]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    if (size > largestComponent) largestComponent = size;
  }
}

const isolatedNodes = nodes.filter((n) => degree[n.id] === 0).map((n) => n.id);
const brokenEdges = edges.filter((e) => !idSet.has(e.source) || !idSet.has(e.target));

const stats = {
  totalNodes: numNodes,
  totalEdges: numEdges,
  edgeTypes: Array.from(edgeTypes).sort(),
  averageRelationshipsPerNode: (numEdges / numNodes).toFixed(2),
  graphDensity: density.toFixed(4),
  largestConnectedComponentSize: largestComponent,
  connectedComponentsCount,
  isolatedNodesCount: isolatedNodes.length,
  learningPathsCount: learningPaths.length,
  recommendationCount: recommendedStacks.length,
  generatedAt: new Date().toISOString(),
};
fs.writeFileSync(
  path.join(registryDir, 'graph-statistics.json'),
  JSON.stringify(stats, null, 2) + '\n',
);

const health = {
  status: brokenEdges.length === 0 ? 'healthy' : 'degraded',
  totalNodes: numNodes,
  totalEdges: numEdges,
  duplicateEdgesCount: 0,
  brokenEdgesCount: brokenEdges.length,
  isolatedNodesCount: isolatedNodes.length,
  isolatedNodes,
  largestConnectedComponentSize: largestComponent,
  connectedComponentsCount,
  generatedAt: stats.generatedAt,
};
fs.writeFileSync(
  path.join(registryDir, 'graph-health.json'),
  JSON.stringify(health, null, 2) + '\n',
);

console.log(`Knowledge Graph synchronized: ${numNodes} nodes, ${numEdges} edges, ${isolatedNodes.length} isolated, ${brokenEdges.length} broken.`);
