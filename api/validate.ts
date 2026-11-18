interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status(code: number): { json(body: unknown): unknown };
}

const VALID_TIERS = new Set([
  'unverified',
  'schema_validated',
  'documentation_checked',
  'code_example_tested',
  'sandbox_integration_tested',
  'officially_maintained',
]);

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      valid: false,
      diagnostics: [
        {
          rule: 'V-001',
          category: 'Payload',
          severity: 'error',
          message: 'Request body must be a JSON object representing skill metadata.',
        },
      ],
    });
  }

  const m = req.body as Record<string, unknown>;
  const diagnostics: Array<{
    rule: string;
    category: string;
    severity: string;
    message: string;
  }> = [];

  if (typeof m.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.id)) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Identifier Format',
      severity: 'error',
      message: 'Field "id" must be a lowercase kebab-case string.',
    });
  }

  if (typeof m.name !== 'string' || m.name.trim().length === 0) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Metadata Presence',
      severity: 'error',
      message: 'Field "name" must be a non-empty string.',
    });
  }

  if (typeof m.description !== 'string' || m.description.trim().length < 10) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Metadata Presence',
      severity: 'error',
      message: 'Field "description" must be at least 10 characters.',
    });
  }

  if (typeof m.version !== 'string' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(m.version)) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Versioning',
      severity: 'error',
      message: 'Field "version" must follow semantic versioning (e.g., 1.0.0).',
    });
  }

  for (const field of ['categories', 'tags', 'sdkLanguages', 'supportedAgents'] as const) {
    const val = m[field];
    if (!Array.isArray(val) || val.length === 0 || !val.every((v) => typeof v === 'string')) {
      diagnostics.push({
        rule: 'V-004',
        category: 'Schema Validation',
        severity: 'error',
        message: `Field "${field}" must be a non-empty array of strings.`,
      });
    }
  }

  if (typeof m.license !== 'string' || m.license.trim().length === 0) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Schema Validation',
      severity: 'error',
      message: 'Field "license" is required.',
    });
  }

  if (typeof m.authType !== 'string' || m.authType.trim().length === 0) {
    diagnostics.push({
      rule: 'V-004',
      category: 'Schema Validation',
      severity: 'error',
      message: 'Field "authType" is required.',
    });
  }

  if (m.verificationTier !== undefined && !VALID_TIERS.has(String(m.verificationTier))) {
    diagnostics.push({
      rule: 'V-003',
      category: 'Trust & Accuracy',
      severity: 'error',
      message: `Invalid verificationTier "${String(m.verificationTier)}".`,
    });
  }

  if (m.official === true && m.verificationTier !== 'officially_maintained') {
    diagnostics.push({
      rule: 'V-003',
      category: 'Trust & Accuracy',
      severity: 'error',
      message: 'official=true requires verificationTier="officially_maintained".',
    });
  }

  return res.status(200).json({
    valid: !diagnostics.some((d) => d.severity === 'error'),
    diagnostics,
  });
}
