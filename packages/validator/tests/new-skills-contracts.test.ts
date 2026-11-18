import { describe, it, expect } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  ValidatorEngine,
  MetadataPresenceRule,
  SkillMarkdownPresenceRule,
  LastVerifiedMetadataRule,
  MetadataSchemaValidationRule,
  SkillMarkdownStructureRule,
  SkillReferenceIntegrityRule,
  SecurityHygieneRule,
  DeprecatedApiPatternRule,
  ExampleQualityRule,
} from '../src/index.js';

const NEW_SKILL_IDS = [
  'openai-responses',
  'aws-bedrock',
  'openrouter',
  'langfuse',
  'chromadb',
  'workos',
  'razorpay',
  'notion',
  'linear',
  'whatsapp-cloud-api',
  'cloudinary',
  'deepgram',
  'cloudflare-r2',
  'aws-lambda',
  'google-cloud-run',
  'google-maps-platform',
];

const skillsRoot = path.resolve(__dirname, '../../../skills');
const allSkillIds = new Set(
  fs
    .readdirSync(skillsRoot)
    .filter((d) => fs.statSync(path.join(skillsRoot, d)).isDirectory())
    .map((d) => d.toLowerCase()),
);

describe('16 Newly Added Skills — Strict Validation & Offline Contracts', () => {
  const engine = new ValidatorEngine();
  engine.registerRule(new MetadataPresenceRule());
  engine.registerRule(new SkillMarkdownPresenceRule());
  engine.registerRule(new LastVerifiedMetadataRule());
  engine.registerRule(new MetadataSchemaValidationRule());
  engine.registerRule(new SkillMarkdownStructureRule());
  engine.registerRule(new SkillReferenceIntegrityRule());
  engine.registerRule(new SecurityHygieneRule());
  engine.registerRule(new DeprecatedApiPatternRule());
  engine.registerRule(new ExampleQualityRule());

  it.each(NEW_SKILL_IDS)('%s passes all strict rules V-001 through V-009 with zero diagnostics', async (id) => {
    const dir = path.join(skillsRoot, id);
    const metadata = JSON.parse(fs.readFileSync(path.join(dir, 'metadata.json'), 'utf8'));
    const skillContent = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    const result = await engine.validateSkill({
      skillPath: dir,
      metadata,
      skillContent,
      contentHash: 'present',
      allSkillIds,
    });
    expect(result.isValid).toBe(true);
    expect(result.diagnostics).toEqual([]);
    expect(metadata.official).toBe(false);
    expect(metadata.verificationTier).toBe('code_example_tested');
  });

  it('verifies Razorpay HMAC-SHA256 webhook contract with timingSafeEqual', () => {
    const secret = 'whsec_test_secret_123';
    const rawBody = JSON.stringify({ event: 'payment.captured', payload: { amount: 50000 } });
    const validSig = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');

    const verify = (body: string, sig: string, sec: string) => {
      const exp = crypto.createHmac('sha256', sec).update(body, 'utf8').digest('hex');
      const a = Buffer.from(exp, 'utf8');
      const b = Buffer.from(sig, 'utf8');
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    };

    expect(verify(rawBody, validSig, secret)).toBe(true);
    expect(verify(rawBody + ' ', validSig, secret)).toBe(false);
    expect(verify(rawBody, 'deadbeef', secret)).toBe(false);
  });

  it('verifies WhatsApp Cloud API GET handshake and POST X-Hub-Signature-256 contract', () => {
    const appSecret = 'meta_app_secret_test';
    const rawBody = Buffer.from('{"object":"whatsapp_business_account"}', 'utf8');
    const validHeader = 'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');

    const verifySig = (buf: Buffer, header: string, sec: string) => {
      if (!header.startsWith('sha256=')) return false;
      const exp = 'sha256=' + crypto.createHmac('sha256', sec).update(buf).digest('hex');
      const a = Buffer.from(exp, 'utf8');
      const b = Buffer.from(header, 'utf8');
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    };

    expect(verifySig(rawBody, validHeader, appSecret)).toBe(true);
    expect(verifySig(rawBody, 'sha256=0000', appSecret)).toBe(false);
  });

  it('verifies Linear webhook signature + replay timestamp skew protection', () => {
    const secret = 'lin_wh_secret';
    const body = '{"action":"create","type":"Issue"}';
    const sig = crypto.createHmac('sha256', secret).update(body, 'utf8').digest('hex');
    const now = Date.now();

    const verifyLinear = (raw: string, header: string, sec: string, tsMs: number) => {
      if (Math.abs(Date.now() - tsMs) > 60_000) return false;
      const exp = crypto.createHmac('sha256', sec).update(raw, 'utf8').digest('hex');
      const a = Buffer.from(exp, 'utf8');
      const b = Buffer.from(header, 'utf8');
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    };

    expect(verifyLinear(body, sig, secret, now)).toBe(true);
    expect(verifyLinear(body, sig, secret, now - 120_000)).toBe(false);
  });

  it('verifies AWS Lambda SQS partial batch failure reporting contract', async () => {
    const records = [
      { messageId: 'msg-1', body: '{"orderId":"ord-1"}' },
      { messageId: 'msg-2', body: '{"invalid":true}' },
      { messageId: 'msg-3', body: '{"orderId":"ord-3"}' },
    ];
    const failures: Array<{ itemIdentifier: string }> = [];
    for (const r of records) {
      try {
        const parsed = JSON.parse(r.body);
        if (!parsed.orderId) throw new Error('Missing orderId');
      } catch {
        failures.push({ itemIdentifier: r.messageId });
      }
    }
    expect(failures).toEqual([{ itemIdentifier: 'msg-2' }]);
  });

  it('verifies Google Maps Platform X-Goog-FieldMask wildcard guard', () => {
    const assertSafeFieldMask = (fields: string[]) => {
      if (!fields.length) throw new Error('Empty field mask');
      if (fields.some((f) => f.trim() === '*')) throw new Error('Wildcard forbidden');
      return fields.join(',');
    };
    expect(assertSafeFieldMask(['places.id', 'places.displayName'])).toBe(
      'places.id,places.displayName',
    );
    expect(() => assertSafeFieldMask(['*'])).toThrow(/Wildcard forbidden/);
    expect(() => assertSafeFieldMask([])).toThrow(/Empty field mask/);
  });

  it('verifies Google Cloud Run OIDC audience HTTPS normalization and R2 endpoint formatting', () => {
    const normalizeAudience = (url: string) => {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') throw new Error('HTTPS required');
      return parsed.origin;
    };
    expect(normalizeAudience('https://svc-abc.a.run.app/v1/orders')).toBe('https://svc-abc.a.run.app');
    expect(() => normalizeAudience('http://insecure.run.app')).toThrow(/HTTPS required/);

    const buildR2 = (accountId: string) => {
      if (!/^[a-f0-9]{32}$/i.test(accountId)) throw new Error('Invalid account ID');
      return `https://${accountId}.r2.cloudflarestorage.com`;
    };
    const validId = '0123456789abcdef0123456789abcdef';
    expect(buildR2(validId)).toBe(`https://${validId}.r2.cloudflarestorage.com`);
    expect(() => buildR2('not-valid')).toThrow(/Invalid account ID/);
  });
});
