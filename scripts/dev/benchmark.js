const fs = require('fs');
const path = require('path');
const os = require('os');
const { performance } = require('perf_hooks');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '../..');
const skillsDir = path.join(repoRoot, 'skills');
const reportsDir = path.join(repoRoot, 'reports');

function statsFromSamples(samples) {
  const sorted = [...samples].sort((a, b) => a - b);
  const sum = sorted.reduce((a, b) => a + b, 0);
  const p = (pct) => sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * pct))];
  return {
    iterations: sorted.length,
    minMs: Number(sorted[0].toFixed(3)),
    medianMs: Number(p(0.5).toFixed(3)),
    meanMs: Number((sum / sorted.length).toFixed(3)),
    p95Ms: Number(p(0.95).toFixed(3)),
    maxMs: Number(sorted[sorted.length - 1].toFixed(3)),
  };
}

async function runBenchmarks() {
  const { RegistryCache, SearchIndex } = require(
    path.join(repoRoot, 'packages/registry/dist/index.js'),
  );
  const {
    ValidatorEngine,
    MetadataPresenceRule,
    SkillMarkdownPresenceRule,
    LastVerifiedMetadataRule,
    MetadataSchemaValidationRule,
    SkillMarkdownStructureRule,
    SkillReferenceIntegrityRule,
    SecurityHygieneRule,
  } = require(path.join(repoRoot, 'packages/validator/dist/index.js'));

  const skillIds = fs
    .readdirSync(skillsDir)
    .filter((f) => fs.statSync(path.join(skillsDir, f)).isDirectory())
    .sort();
  const allSkillIds = new Set(skillIds.map((id) => id.toLowerCase()));

  // 1. Cold-start workspace parse (first read from filesystem)
  const coldStart = performance.now();
  const parsedSkills = skillIds.map((id) => {
    const dir = path.join(skillsDir, id);
    const meta = JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
    const md = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    return { id, dir, meta, md };
  });
  const coldParseMs = Number((performance.now() - coldStart).toFixed(3));

  // 2. Warm workspace parse (25 iterations)
  const warmParseSamples = [];
  for (let i = 0; i < 25; i++) {
    const t0 = performance.now();
    for (const id of skillIds) {
      const dir = path.join(skillsDir, id);
      JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
      fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    }
    warmParseSamples.push(performance.now() - t0);
  }

  // 3. Registry load + real inverted index build (25 iterations)
  const registryLoadSamples = [];
  let sharedSearchIndex = null;
  for (let i = 0; i < 25; i++) {
    const t0 = performance.now();
    const cache = new RegistryCache(true);
    for (const item of parsedSkills) {
      cache.set(item.meta, 'local');
    }
    const idx = new SearchIndex(cache);
    idx.rebuildIndex();
    registryLoadSamples.push(performance.now() - t0);
    sharedSearchIndex = idx;
  }

  // 4. Inverted-index search latency & accuracy (200 queries across 8 realistic terms)
  const queries = [
    { term: 'stripe', expectId: 'stripe' },
    { term: 'embeddings vector rag', expectId: 'qdrant' },
    { term: 'razorpay webhooks', expectId: 'razorpay' },
    { term: 'aws bedrock converse', expectId: 'aws-bedrock' },
    { term: 'google maps fieldmask', expectId: 'google-maps-platform' },
    { term: 'oauth2 authkit sso', expectId: 'workos' },
    { term: 'cloudflare r2 presigned', expectId: 'cloudflare-r2' },
    { term: 'whatsapp webhook hmac', expectId: 'whatsapp-cloud-api' },
  ];

  const searchSamples = [];
  const accuracyChecks = [];
  for (const q of queries) {
    const res = sharedSearchIndex.search({ term: q.term });
    const topIds = res.slice(0, 5).map((s) => s.id);
    accuracyChecks.push({
      query: q.term,
      expectedInTop5: q.expectId,
      matched: topIds.includes(q.expectId),
      resultCount: res.length,
      top5: topIds,
    });
  }
  for (let i = 0; i < 200; i++) {
    const q = queries[i % queries.length];
    const t0 = performance.now();
    sharedSearchIndex.search({ term: q.term });
    searchSamples.push(performance.now() - t0);
  }

  // 5. Full strict validation (V-001 through V-007, 15 iterations)
  const engine = new ValidatorEngine();
  engine.registerRule(new MetadataPresenceRule());
  engine.registerRule(new SkillMarkdownPresenceRule());
  engine.registerRule(new LastVerifiedMetadataRule());
  engine.registerRule(new MetadataSchemaValidationRule());
  engine.registerRule(new SkillMarkdownStructureRule());
  engine.registerRule(new SkillReferenceIntegrityRule());
  engine.registerRule(new SecurityHygieneRule());

  const contexts = parsedSkills.map((s) => ({
    skillPath: s.dir,
    metadata: s.meta,
    skillContent: s.md,
    contentHash: 'present',
    allSkillIds,
  }));

  const validationSamples = [];
  let lastValErrors = 0;
  for (let i = 0; i < 15; i++) {
    const t0 = performance.now();
    const res = await engine.validateAll(contexts);
    validationSamples.push(performance.now() - t0);
    lastValErrors = res.filter((r) => !r.isValid).length;
  }

  // 6. CLI startup & execution latency (5 runs of `cli version --json`)
  const cliBin = path.join(repoRoot, 'packages/cli/dist/bin.js');
  const cliStartupSamples = [];
  for (let i = 0; i < 5; i++) {
    const t0 = performance.now();
    execFileSync(process.execPath, [cliBin, 'version', '--json'], {
      cwd: repoRoot,
      stdio: 'pipe',
    });
    cliStartupSamples.push(performance.now() - t0);
  }

  // 7. Synthetic 1,000-skill scalability (registry load + inverted index + search)
  const synthCache = new RegistryCache(true);
  const tSynthLoad = performance.now();
  for (let i = 0; i < 1000; i++) {
    synthCache.set(
      {
        id: `synthetic-api-${i}`,
        name: `Synthetic API ${i}`,
        description: `Scalability test API ${i} supporting webhooks, embeddings, and vector search.`,
        version: '1.0.0',
        license: 'MIT',
        categories: [i % 2 === 0 ? 'AI' : 'Payments'],
        tags: ['synthetic', i % 5 === 0 ? 'vector' : 'rest', `group-${i % 20}`],
        sdkLanguages: ['typescript'],
        authType: 'api_key',
        supportedAgents: ['claude-code'],
      },
      'local',
    );
  }
  const synthIdx = new SearchIndex(synthCache);
  synthIdx.rebuildIndex();
  const synthIndexBuildMs = Number((performance.now() - tSynthLoad).toFixed(3));

  const synthSearchSamples = [];
  for (let i = 0; i < 100; i++) {
    const t0 = performance.now();
    synthIdx.search({ term: 'vector webhooks' });
    synthSearchSamples.push(performance.now() - t0);
  }

  const mem = process.memoryUsage();
  const report = {
    timestamp: new Date().toISOString(),
    environment: {
      nodeVersion: process.version,
      platform: `${os.platform()} ${os.arch()} (${os.release()})`,
      cpuModel: os.cpus()[0]?.model || 'unknown',
      cpuCores: os.cpus().length,
      totalMemoryGiB: Number((os.totalmem() / 1024 ** 3).toFixed(2)),
    },
    catalog: {
      totalSkills: parsedSkills.length,
      invertedIndexTerms: sharedSearchIndex.getTermCount(),
      strictValidationFailures: lastValErrors,
    },
    benchmarks: {
      coldWorkspaceParseMs: coldParseMs,
      warmWorkspaceParse: statsFromSamples(warmParseSamples),
      registryLoadAndIndexBuild: statsFromSamples(registryLoadSamples),
      invertedIndexSearch: statsFromSamples(searchSamples),
      strictCatalogValidation: statsFromSamples(validationSamples),
      cliStartupVersionCmd: statsFromSamples(cliStartupSamples),
      synthetic1000IndexBuildMs: synthIndexBuildMs,
      synthetic1000Search: statsFromSamples(synthSearchSamples),
    },
    searchAccuracy: {
      passed: accuracyChecks.filter((c) => c.matched).length,
      total: accuracyChecks.length,
      details: accuracyChecks,
    },
    memoryUsageMB: {
      rss: Number((mem.rss / 1024 ** 2).toFixed(2)),
      heapUsed: Number((mem.heapUsed / 1024 ** 2).toFixed(2)),
      heapTotal: Number((mem.heapTotal / 1024 ** 2).toFixed(2)),
    },
  };

  fs.mkdirSync(reportsDir, { recursive: true });
  fs.writeFileSync(
    path.join(reportsDir, 'benchmark-results.json'),
    JSON.stringify(report, null, 2) + '\n',
  );

  console.log('=== REPRODUCIBLE BENCHMARK SUITE RESULTS ===');
  console.log(`Environment: Node ${report.environment.nodeVersion} | ${report.environment.platform} | ${report.environment.cpuCores} vCPU | ${report.environment.totalMemoryGiB} GiB RAM`);
  console.log(`Catalog: ${report.catalog.totalSkills} skills | ${report.catalog.invertedIndexTerms} indexed tokens | ${report.catalog.strictValidationFailures} validation failures`);
  console.log(`Cold workspace parse:     ${report.benchmarks.coldWorkspaceParseMs} ms`);
  console.log(`Warm workspace parse:     median ${report.benchmarks.warmWorkspaceParse.medianMs} ms | p95 ${report.benchmarks.warmWorkspaceParse.p95Ms} ms`);
  console.log(`Registry + Index build:   median ${report.benchmarks.registryLoadAndIndexBuild.medianMs} ms | p95 ${report.benchmarks.registryLoadAndIndexBuild.p95Ms} ms`);
  console.log(`Inverted-index search:    median ${report.benchmarks.invertedIndexSearch.medianMs} ms | p95 ${report.benchmarks.invertedIndexSearch.p95Ms} ms`);
  console.log(`Strict validation (all):  median ${report.benchmarks.strictCatalogValidation.medianMs} ms | p95 ${report.benchmarks.strictCatalogValidation.p95Ms} ms`);
  console.log(`CLI cold startup:         median ${report.benchmarks.cliStartupVersionCmd.medianMs} ms | p95 ${report.benchmarks.cliStartupVersionCmd.p95Ms} ms`);
  console.log(`1,000-skill index build:  ${report.benchmarks.synthetic1000IndexBuildMs} ms | search median ${report.benchmarks.synthetic1000Search.medianMs} ms`);
  console.log(`Search accuracy:          ${report.searchAccuracy.passed}/${report.searchAccuracy.total} top-5 expected hits`);
  console.log(`Memory RSS / HeapUsed:    ${report.memoryUsageMB.rss} MB / ${report.memoryUsageMB.heapUsed} MB`);
}

runBenchmarks().catch((err) => {
  console.error(err);
  process.exit(1);
});
