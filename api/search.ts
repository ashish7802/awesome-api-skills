import fs from 'fs';
import path from 'path';

interface SkillRecord {
  id: string;
  name?: string;
  description?: string;
  categories?: string[];
  tags?: string[];
}

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): { json(body: unknown): unknown };
}

let cachedSkills: SkillRecord[] | null = null;

function loadSkills(): SkillRecord[] {
  if (cachedSkills) return cachedSkills;
  const candidates = [
    path.join(process.cwd(), 'src', 'data', 'skillsData.json'),
    typeof __dirname !== 'undefined'
      ? path.resolve(__dirname, '..', 'src', 'data', 'skillsData.json')
      : '',
  ].filter(Boolean);

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      cachedSkills = Array.isArray(raw.skills) ? (raw.skills as SkillRecord[]) : [];
      return cachedSkills;
    }
  }
  return [];
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed. Use GET.' });
  }

  const rawQ = Array.isArray(req.query?.q) ? req.query?.q[0] : req.query?.q;
  const q = String(rawQ || '').trim().slice(0, 200).toLowerCase();
  const skills = loadSkills();

  if (!q) {
    return res.status(200).json({
      query: '',
      count: skills.length,
      results: skills.slice(0, 20),
    });
  }

  const tokens = q.split(/\s+/).filter((t) => t.length > 1);
  const scored = skills
    .map((s) => {
      const hay = [
        s.id || '',
        s.name || '',
        s.description || '',
        ...(s.categories || []),
        ...(s.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      let score = 0;
      if (s.id.toLowerCase() === q) score += 100;
      for (const tok of tokens.length ? tokens : [q]) {
        if (s.id.toLowerCase().includes(tok)) score += 20;
        if ((s.name || '').toLowerCase().includes(tok)) score += 15;
        if (hay.includes(tok)) score += 5;
      }
      return { skill: s, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.skill);

  return res.status(200).json({
    query: q,
    count: scored.length,
    results: scored,
  });
}
