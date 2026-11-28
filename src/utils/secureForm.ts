import { z } from 'zod';
import type { Language } from '../content/portfolio-data';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/71dc468991040c93f0ff7dab032f7866';
const SUPABASE_URL = 'https://tnjvtlrxwwswknajcagn.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuanZ0bHJ4d3dzd2tuYWpjYWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NTIyMTUsImV4cCI6MjEwOTAyODIxNX0.TF0JdFC1yOEyBJpBI5UqNrDBAHepdubzVlky7gfdIcQ';

const COOLDOWN_MS = 60 * 1000;
const MIN_FILL_TIME_MS = 2500;
const LAST_SUBMIT_KEY = 'ac_last_submit';
const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
  'application/zip',
  'application/x-zip-compressed',
]);

export const FIELD_LIMITS = {
  fullName: 90,
  email: 120,
  phone: 45,
  activityCity: 120,
  hasWebsite: 160,
  mainGoal: 1500,
  businessName: 100,
  instagram: 100,
  logoLink: 300,
} as const;

export type SubmitError = 'spam' | 'tooFast' | 'cooldown' | 'invalid' | 'network';

export class FormSubmitError extends Error {
  constructor(public code: SubmitError) {
    super(code);
  }
}

/** Removes control characters, HTML tags and angle brackets, trims and caps length. */
export const sanitize = (value: string, maxLength: number): string =>
  value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);

const PHONE_REGEX = /^[+\d\s().-]{6,45}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidPhone = (value: string) => PHONE_REGEX.test(value.trim());
export const isValidEmail = (value: string) => EMAIL_REGEX.test(value.trim());

export const contactPayloadSchema = z.object({
  fullName: z.string().min(2).max(FIELD_LIMITS.fullName),
  email: z.string().email().max(FIELD_LIMITS.email),
  phone: z.string().regex(PHONE_REGEX).max(FIELD_LIMITS.phone),
  activityCity: z.string().min(2).max(FIELD_LIMITS.activityCity),
  interests: z.array(z.string().max(60)).max(10),
  hasWebsite: z.string().min(1).max(FIELD_LIMITS.hasWebsite),
  mainGoal: z.string().min(3).max(FIELD_LIMITS.mainGoal),
  businessName: z.string().max(FIELD_LIMITS.businessName).optional(),
  instagram: z.string().max(FIELD_LIMITS.instagram).optional(),
  logoLink: z.string().max(FIELD_LIMITS.logoLink).optional(),
  attachedFileUrl: z.string().url().max(500).optional(),
  attachedFileName: z.string().max(200).optional(),
  privacyAccepted: z.literal(true),
  honeypot: z.string().max(100),
  startedAt: z.number(),
  subject: z.string().max(200).optional(),
  language: z.enum(['it', 'es']).optional(),
});

export interface NewContactFormData {
  fullName: string;
  email: string;
  phone: string;
  activityCity: string;
  interests: string[];
  hasWebsite: string;
  mainGoal: string;
  businessName?: string;
  instagram?: string;
  logoLink?: string;
  attachedFileUrl?: string;
  attachedFileName?: string;
  privacyAccepted?: boolean;
  honeypot: string;
  startedAt: number;
  subject?: string;
  language?: Language;
}

/** Builds a pre-filled WhatsApp URL containing the user's brief so they always have an instant fallback. */
export const buildWhatsAppFallbackUrl = (
  data: Partial<NewContactFormData>,
  lang: Language = 'it'
): string => {
  const lines =
    lang === 'es'
      ? [
          '¡Hola Antony! Te escribo desde antonycarrion.com para solicitar presupuesto:',
          data.fullName ? `• Nombre: ${sanitize(data.fullName, FIELD_LIMITS.fullName)}` : null,
          data.activityCity
            ? `• Negocio/Ciudad: ${sanitize(data.activityCity, FIELD_LIMITS.activityCity)}`
            : null,
          data.email ? `• Email: ${sanitize(data.email, FIELD_LIMITS.email)}` : null,
          data.interests?.length ? `• Servicios: ${data.interests.join(', ')}` : null,
          data.hasWebsite ? `• Web actual: ${sanitize(data.hasWebsite, FIELD_LIMITS.hasWebsite)}` : null,
          data.mainGoal ? `• Objetivo: ${sanitize(data.mainGoal, 400)}` : null,
        ]
      : [
          'Ciao Antony! Ti scrivo da antonycarrion.com per richiedere un preventivo:',
          data.fullName ? `• Nome: ${sanitize(data.fullName, FIELD_LIMITS.fullName)}` : null,
          data.activityCity
            ? `• Attività/Città: ${sanitize(data.activityCity, FIELD_LIMITS.activityCity)}`
            : null,
          data.email ? `• Email: ${sanitize(data.email, FIELD_LIMITS.email)}` : null,
          data.interests?.length ? `• Servizi: ${data.interests.join(', ')}` : null,
          data.hasWebsite ? `• Sito attuale: ${sanitize(data.hasWebsite, FIELD_LIMITS.hasWebsite)}` : null,
          data.mainGoal ? `• Obiettivo: ${sanitize(data.mainGoal, 400)}` : null,
        ];

  const text = lines.filter(Boolean).join('\n');
  return `https://wa.me/393454184481?text=${encodeURIComponent(text)}`;
};

/** Uploads an optional logo/attachment file to public Supabase Storage bucket */
export const uploadLeadAttachment = async (file: File): Promise<string> => {
  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('FILE_TOO_LARGE');
  }
  if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('UNSUPPORTED_FILE_TYPE');
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `leads/${Date.now()}-${Math.random().toString(36).substring(2, 8)}-${cleanName}`;

  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/lead-attachments/${path}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': file.type || 'application/octet-stream',
    },
    body: file,
  });

  if (!res.ok) {
    throw new Error('UPLOAD_FAILED');
  }

  return `${SUPABASE_URL}/storage/v1/object/public/lead-attachments/${path}`;
};

export const submitContactForm = async (data: NewContactFormData): Promise<void> => {
  if (data.honeypot && data.honeypot.trim() !== '') {
    throw new FormSubmitError('spam');
  }

  if (Date.now() - data.startedAt < MIN_FILL_TIME_MS) {
    throw new FormSubmitError('tooFast');
  }

  try {
    const last = Number(localStorage.getItem(LAST_SUBMIT_KEY) || 0);
    if (Date.now() - last < COOLDOWN_MS) {
      throw new FormSubmitError('cooldown');
    }
  } catch (e) {
    if (e instanceof FormSubmitError) throw e;
  }

  const sanitized = {
    fullName: sanitize(data.fullName, FIELD_LIMITS.fullName),
    email: sanitize(data.email, FIELD_LIMITS.email),
    phone: sanitize(data.phone, FIELD_LIMITS.phone),
    activityCity: sanitize(data.activityCity, FIELD_LIMITS.activityCity),
    interests: (data.interests || []).map((i) => sanitize(i, 60)).filter(Boolean),
    hasWebsite: sanitize(data.hasWebsite, FIELD_LIMITS.hasWebsite),
    mainGoal: sanitize(data.mainGoal, FIELD_LIMITS.mainGoal),
    businessName: data.businessName ? sanitize(data.businessName, FIELD_LIMITS.businessName) : undefined,
    instagram: data.instagram ? sanitize(data.instagram, FIELD_LIMITS.instagram) : undefined,
    logoLink: data.logoLink ? sanitize(data.logoLink, FIELD_LIMITS.logoLink) : undefined,
    attachedFileUrl: data.attachedFileUrl,
    attachedFileName: data.attachedFileName,
    privacyAccepted: (data.privacyAccepted ?? true) as true,
    honeypot: '',
    startedAt: data.startedAt,
    subject: data.subject,
    language: data.language,
  };

  const parsed = contactPayloadSchema.safeParse(sanitized);
  if (!parsed.success) {
    throw new FormSubmitError('invalid');
  }

  // 1. Try serverless /api/contact first (active on Vercel production / vercel dev)
  let apiHandled = false;
  try {
    const apiRes = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
    });

    if (apiRes.ok) {
      apiHandled = true;
    } else if (apiRes.status === 429) {
      throw new FormSubmitError('cooldown');
    } else if (apiRes.status === 400) {
      throw new FormSubmitError('invalid');
    }
  } catch (err) {
    if (err instanceof FormSubmitError) throw err;
    // If /api/contact is unavailable (e.g. static Vite dev), fall back to direct backend endpoints
  }

  if (!apiHandled) {
    const interestsText =
      parsed.data.interests.length > 0 ? parsed.data.interests.join(', ') : 'Nessuna indicata';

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
          name: parsed.data.fullName,
          contact: parsed.data.phone,
          phone: parsed.data.phone,
          email: parsed.data.email,
          service_needed: interestsText,
          website: parsed.data.hasWebsite,
          message: [
            `Attività e Città: ${parsed.data.activityCity}`,
            `Interessi: ${interestsText}`,
            `Sito Attuale: ${parsed.data.hasWebsite}`,
            `Obiettivo Principale: ${parsed.data.mainGoal}`,
            parsed.data.businessName ? `Nome Business: ${parsed.data.businessName}` : null,
            parsed.data.instagram ? `Instagram: ${parsed.data.instagram}` : null,
            parsed.data.logoLink ? `Link Logo: ${parsed.data.logoLink}` : null,
            parsed.data.attachedFileUrl ? `File Allegato: ${parsed.data.attachedFileUrl}` : null,
          ]
            .filter(Boolean)
            .join('\n'),
          source: 'antonycarrion.com (Richiesta Anteprima)',
          status: 'new',
          alerted: false,
        }),
      });
      supabaseOk = supaRes.ok;
    } catch {
      /* fallback below */
    }

    let emailOk = false;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: JSON.stringify({
          'Nome e Cognome': parsed.data.fullName,
          Email: parsed.data.email,
          'Telefono / WhatsApp': parsed.data.phone,
          'Attività e Città': parsed.data.activityCity,
          'Cosa ti interessa': interestsText,
          'Hai già un sito?': parsed.data.hasWebsite,
          'Obiettivo Principale': parsed.data.mainGoal,
          'Nome del Business (opzionale)': parsed.data.businessName || '-',
          'Instagram del Business (opzionale)': parsed.data.instagram || '-',
          'Link al Logo (opzionale)': parsed.data.logoLink || '-',
          'File Caricato (opzionale)': parsed.data.attachedFileUrl || '-',
          'Consenso Privacy': 'Sì, accettato',
          _subject: parsed.data.subject || 'Nuova Richiesta Anteprima dal Portfolio!',
          _template: 'box',
          _captcha: 'false',
          _honey: '',
        }),
      });
      emailOk = res.ok;
    } catch {
      /* ignore if Supabase succeeded */
    }

    if (!supabaseOk && !emailOk) {
      throw new FormSubmitError('network');
    }
  }

  try {
    localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
};
