import fs from 'fs';
import path from 'path';

interface SkillRecord {
  id: string;
  categories?: string[];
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

  const rawId = Array.isArray(req.query?.id) ? req.query?.id[0] : req.query?.id;
  const rawCategory = Array.isArray(req.query?.category)
    ? req.query?.category[0]
    : req.query?.category;
  let skills = loadSkills();

  if (rawId) {
    const id = String(rawId).trim().slice(0, 100);
    if (!/^[a-z0-9-]+$/i.test(id)) {
      return res.status(400).json({ error: 'Invalid skill id format.' });
    }
    const found = skills.find((s) => String(s.id || '').toLowerCase() === id.toLowerCase());
    if (!found) {
      return res.status(404).json({ error: `Skill "${id}" not found` });
    }
    return res.status(200).json(found);
  }

  if (rawCategory) {
    const category = String(rawCategory).trim().slice(0, 100).toLowerCase();
    skills = skills.filter((s) =>
      (s.categories || []).some((c) => String(c).toLowerCase() === category),
    );
  }

  return res.status(200).json({
    total: skills.length,
    skills,
  });
}
