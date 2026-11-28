import { z } from 'zod';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/71dc468991040c93f0ff7dab032f7866';
const SUPABASE_URL =
  process.env.SUPABASE_URL || 'https://tnjvtlrxwwswknajcagn.supabase.co';
const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuanZ0bHJ4d3dzd2tuYWpjYWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NTIyMTUsImV4cCI6MjEwOTAyODIxNX0.TF0JdFC1yOEyBJpBI5UqNrDBAHepdubzVlky7gfdIcQ';

const PHONE_REGEX = /^[+\d\s().-]{6,45}$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 4;

// Simple sliding-window per-instance rate limit (defense in depth alongside client cooldown)
const recentIpHits = new Map<string, number[]>();

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(90),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().regex(PHONE_REGEX).max(45),
  activityCity: z.string().trim().min(2).max(120),
  interests: z.array(z.string().trim().max(60)).max(10).default([]),
  hasWebsite: z.string().trim().min(1).max(160),
  mainGoal: z.string().trim().min(3).max(1500),
  businessName: z.string().trim().max(100).optional(),
  instagram: z.string().trim().max(100).optional(),
  logoLink: z.string().trim().max(300).optional(),
  attachedFileUrl: z.string().url().max(500).optional(),
  privacyAccepted: z.literal(true),
  honeypot: z.string().max(100).optional().default(''),
  startedAt: z.number().optional(),
  subject: z.string().trim().max(200).optional(),
  language: z.enum(['it', 'es']).optional(),
});

function sanitizeText(value: string): string {
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : null) ||
    req.socket?.remoteAddress ||
    'unknown';

  const now = Date.now();
  const hits = (recentIpHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) {
    return res.status(429).json({ error: 'Too many requests' });
  }
  hits.push(now);
  recentIpHits.set(ip, hits);

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Validation failed' });
  }

  const data = parsed.data;
  if (data.honeypot && data.honeypot.trim() !== '') {
    // Silent accept for bots
    return res.status(200).json({ ok: true });
  }

  if (typeof data.startedAt === 'number' && now - data.startedAt < 2000) {
    return res.status(400).json({ error: 'Submitted too quickly' });
  }

  const fullName = sanitizeText(data.fullName);
  const email = sanitizeText(data.email);
  const phone = sanitizeText(data.phone);
  const activityCity = sanitizeText(data.activityCity);
  const hasWebsite = sanitizeText(data.hasWebsite);
  const mainGoal = sanitizeText(data.mainGoal);
  const businessName = data.businessName ? sanitizeText(data.businessName) : '';
  const instagram = data.instagram ? sanitizeText(data.instagram) : '';
  const logoLink = data.logoLink ? sanitizeText(data.logoLink) : '';
  const interestsList = data.interests.map(sanitizeText).filter(Boolean);
  const interestsText = interestsList.length > 0 ? interestsList.join(', ') : 'Nessuna indicata';

  let supabaseOk = false;
  try {
    const supaRes = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: fullName,
        contact: phone,
        phone,
        email,
        service_needed: interestsText,
        website: hasWebsite,
        message: [
          `Attività e Città: ${activityCity}`,
          `Interessi: ${interestsText}`,
          `Sito Attuale: ${hasWebsite}`,
          `Obiettivo Principale: ${mainGoal}`,
          businessName ? `Nome Business: ${businessName}` : null,
          instagram ? `Instagram: ${instagram}` : null,
          logoLink ? `Link Logo: ${logoLink}` : null,
          data.attachedFileUrl ? `File Allegato: ${data.attachedFileUrl}` : null,
        ]
          .filter(Boolean)
          .join('\n'),
        source: 'antonycarrion.com (/api/contact)',
        status: 'new',
        alerted: false,
      }),
    });
    supabaseOk = supaRes.ok;
  } catch {
    /* ignore */
  }

  let emailOk = false;
  try {
    const mailRes = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: 'https://www.antonycarrion.com/',
      },
      body: JSON.stringify({
        'Nome e Cognome': fullName,
        Email: email,
        'Telefono / WhatsApp': phone,
        'Attività e Città': activityCity,
        'Cosa ti interessa': interestsText,
        'Hai già un sito?': hasWebsite,
        'Obiettivo Principale': mainGoal,
        'Nome del Business (opzionale)': businessName || '-',
        'Instagram del Business (opzionale)': instagram || '-',
        'Link al Logo (opzionale)': logoLink || '-',
        'File Caricato (opzionale)': data.attachedFileUrl || '-',
        'Consenso Privacy': 'Sì, accettato',
        _subject: data.subject || 'Nuova Richiesta Anteprima dal Portfolio!',
        _template: 'box',
        _captcha: 'false',
        _honey: '',
      }),
    });
    emailOk = mailRes.ok;
  } catch {
    /* ignore */
  }

  if (!supabaseOk && !emailOk) {
    return res.status(502).json({ error: 'Upstream delivery failed' });
  }

  return res.status(200).json({ ok: true });
}
