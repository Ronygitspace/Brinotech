import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import { getRouteSeo } from './src/seo/seoConfig';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  renderSeoHeadHtml,
  renderSsrBodyFallback,
} from './src/seo/seoServer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = fs.existsSync(path.join(__dirname, 'package.json'))
  ? __dirname
  : fs.existsSync(path.join(__dirname, '..', 'package.json'))
    ? path.resolve(__dirname, '..')
    : fs.existsSync(path.join(__dirname, 'data'))
      ? __dirname
      : path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'db.json');
const LEAD_META_FILE = path.join(ROOT_DIR, 'data', 'lead-meta.json');
const ANALYTICS_FILE = path.join(ROOT_DIR, 'data', 'analytics.json');
const BANNERS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'banners');
const THUMBS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'project_thumbnails');
const SHOTS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'project_screenshots');
const OPT_CACHE_DIR = path.join(ROOT_DIR, '.opt-cache');
const PORT = Number(process.env.PORT) || 3000;
const IS_DIST_RUNTIME = path.basename(__dirname) === 'dist';
const IS_PROD = process.env.NODE_ENV === 'production' || IS_DIST_RUNTIME;

const SUPABASE_URL = String(process.env.SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_ROLE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const SUPABASE_STORAGE_BUCKET = String(process.env.SUPABASE_STORAGE_BUCKET || 'brinotech-media').trim() || 'brinotech-media';
const SUPABASE_TIMEOUT_MS = 4500;

const supabaseFetch: typeof fetch = async (input, init) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUPABASE_TIMEOUT_MS);
  const upstreamSignal = init?.signal;
  const onUpstreamAbort = () => controller.abort();
  if (upstreamSignal) {
    if (upstreamSignal.aborted) {
      controller.abort();
    } else {
      upstreamSignal.addEventListener('abort', onUpstreamAbort, { once: true });
    }
  }
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    upstreamSignal?.removeEventListener('abort', onUpstreamAbort);
  }
};

const supabase: SupabaseClient | null =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          fetch: supabaseFetch,
        },
      })
    : null;

export type BannerPageKey = 'home' | 'about' | 'services' | 'portfolio' | 'contact' | 'careers' | 'legal';

export const DEFAULT_BANNERS: Record<BannerPageKey, string> = {
  home: '/src/assets/images/banner_home_hero_1796941753927.jpg',
  about: '/src/assets/images/banner_about_studio_1796941754871.jpg',
  services: '/src/assets/images/banner_services_tech_1796941754858.jpg',
  portfolio: '/src/assets/images/banner_portfolio_work_1796941753889.jpg',
  contact: '/src/assets/images/banner_contact_office_1796941755247.jpg',
  careers: '/src/assets/images/banner_careers_team_1796941755927.jpg',
  legal: '/src/assets/images/banner_contact_office_1796941755247.jpg',
};

const VALID_BANNER_KEYS: BannerPageKey[] = ['home', 'about', 'services', 'portfolio', 'contact', 'careers', 'legal'];

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  hours: string;
  facebookUrl: string;
  linkedinUrl: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '+880 1787-706302',
  email: 'info@brinotech.net',
  address: 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh',
  hours: 'Mon–Fri · 48h Scoping SLA for All New Inquiries',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61550863757847',
  linkedinUrl: 'https://www.linkedin.com/company/brino-tech/',
};

export interface Project {
  id: number;
  name: string;
  type: string | null;
  client_country?: string | null;
  summary: string;
  project_thumbnail: string | null;
  year: number | null;
  technologies_used: string | null;
  project_features: string | null;
  project_screenshot_1: string | null;
  project_screenshot_2: string | null;
  project_screenshot_3: string | null;
  project_screenshot_4: string | null;
  project_screenshot_5: string | null;
  project_screenshot_6: string | null;
  project_screenshot_7: string | null;
  project_screenshot_8: string | null;
  project_screenshot_9: string | null;
  project_reviewer_name: string | null;
  project_reviewer_occupation: string | null;
  project_reviewer_testimonial: string | null;
  created_at: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'qualified' | 'won' | 'archived';

const VALID_INQUIRY_STATUSES: ReadonlySet<InquiryStatus> = new Set([
  'new',
  'contacted',
  'qualified',
  'won',
  'archived',
]);

interface LeadMetaEntry {
  status: InquiryStatus;
  notes: string;
  updated_at: string;
}

export interface Inquiry {
  id: number;
  topic: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  status?: InquiryStatus;
  notes?: string;
  updated_at?: string;
}

interface AdminAuthRecord {
  salt: string;
  hash: string;
}

interface DatabaseSchema {
  projects: Project[];
  inquiries: Inquiry[];
  banners: Record<BannerPageKey, string>;
  siteSettings: SiteSettings;
  adminAuth?: AdminAuthRecord | null;
}

const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const ADMIN_COOKIE_NAME = 'brino_admin_session';

let dbCache: DatabaseSchema | null = null;
const staticAssetCache = new Map<string, { raw: Buffer; gz: Buffer; br: Buffer; contentType: string; etag: string }>();
const webpMemoryCache = new Map<string, { buf: Buffer; etag: string }>();

const DATA_CACHE_TTL_MS = 5 * 60_000;
let siteConfigCache: { value: { siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }; expiresAt: number } | null = null;
let siteConfigRefreshPromise: Promise<{ siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }> | null = null;
let projectsCache: { value: Project[]; expiresAt: number } | null = null;
let projectsRefreshPromise: Promise<Project[]> | null = null;
let prodTemplateCache: string | null = null;

function invalidateSiteConfigCache(): void {
  siteConfigCache = null;
}

function invalidateProjectsCache(): void {
  projectsCache = null;
}

function sendCompressedPayload(
  req: Request,
  res: Response,
  statusCode: number,
  contentType: string,
  payload: string,
  cacheControl: string
): void {
  const buf = Buffer.from(payload, 'utf-8');
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('Vary', 'Accept-Encoding');

  const enc = String(req.headers['accept-encoding'] || '');
  if (buf.length > 512 && enc.includes('br')) {
    res.setHeader('Content-Encoding', 'br');
    res.status(statusCode).end(
      zlib.brotliCompressSync(buf, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
      })
    );
    return;
  }
  if (buf.length > 512 && enc.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.status(statusCode).end(zlib.gzipSync(buf, { level: 6 }));
    return;
  }
  res.status(statusCode).end(buf);
}

function readLocalDb(): DatabaseSchema {
  if (dbCache) return dbCache;
  if (!fs.existsSync(DATA_FILE)) {
    dbCache = {
      projects: [],
      inquiries: [],
      banners: { ...DEFAULT_BANNERS },
      siteSettings: { ...DEFAULT_SITE_SETTINGS },
      adminAuth: null,
    };
    return dbCache;
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
  dbCache = {
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    banners: { ...DEFAULT_BANNERS, ...(parsed.banners || {}) },
    siteSettings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.siteSettings || {}) },
    adminAuth: parsed.adminAuth && parsed.adminAuth.hash && parsed.adminAuth.salt ? parsed.adminAuth : null,
  };
  return dbCache;
}

function writeLocalDb(data: DatabaseSchema): void {
  dbCache = data;
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function sortProjectsDesc(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const da = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dbTime = b.created_at ? new Date(b.created_at).getTime() : 0;
    if (dbTime !== da) return dbTime - da;
    return b.id - a.id;
  });
}

function upgradeBasicAiTerms(raw: string): string {
  return raw
    .replace(/AI Voice\s*&\s*Chatbot Agent Platform/gi, 'AI Voice & Workflow Automation Platform')
    .replace(/conversational shopping chatbot/gi, 'autonomous post-purchase workflow automation')
    .replace(/Embedded Conversational Shopping\s*&\s*Post-Purchase Support Chatbot/gi, 'Autonomous Post-Purchase Resolution & Order Workflow Automation')
    .replace(/Omnichannel WhatsApp\s*&\s*Web Chatbot Synchronization/gi, 'Autonomous Multi-Step CRM & Appointment Workflow Automation')
    .replace(/chatbot agent(s)?/gi, 'workflow automation')
    .replace(/chatbot(s)?/gi, 'workflow automation');
}

function normalizeProjectRow(row: Record<string, unknown>): Project {
  const yearVal = row.year !== null && row.year !== undefined ? Number(row.year) : null;
  return {
    id: Number(row.id),
    name: upgradeBasicAiTerms(String(row.name ?? '')),
    type: row.type ? upgradeBasicAiTerms(String(row.type)) : null,
    client_country: row.client_country ? String(row.client_country) : null,
    summary: upgradeBasicAiTerms(String(row.summary ?? '')),
    project_thumbnail: row.project_thumbnail ? String(row.project_thumbnail) : null,
    year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
    technologies_used: row.technologies_used ? String(row.technologies_used) : null,
    project_features: row.project_features ? upgradeBasicAiTerms(String(row.project_features)) : null,
    project_screenshot_1: row.project_screenshot_1 ? String(row.project_screenshot_1) : null,
    project_screenshot_2: row.project_screenshot_2 ? String(row.project_screenshot_2) : null,
    project_screenshot_3: row.project_screenshot_3 ? String(row.project_screenshot_3) : null,
    project_screenshot_4: row.project_screenshot_4 ? String(row.project_screenshot_4) : null,
    project_screenshot_5: row.project_screenshot_5 ? String(row.project_screenshot_5) : null,
    project_screenshot_6: row.project_screenshot_6 ? String(row.project_screenshot_6) : null,
    project_screenshot_7: row.project_screenshot_7 ? String(row.project_screenshot_7) : null,
    project_screenshot_8: row.project_screenshot_8 ? String(row.project_screenshot_8) : null,
    project_screenshot_9: row.project_screenshot_9 ? String(row.project_screenshot_9) : null,
    project_reviewer_name: row.project_reviewer_name ? String(row.project_reviewer_name) : null,
    project_reviewer_occupation: row.project_reviewer_occupation ? String(row.project_reviewer_occupation) : null,
    project_reviewer_testimonial: row.project_reviewer_testimonial ? String(row.project_reviewer_testimonial) : null,
    created_at: row.created_at ? String(row.created_at) : new Date().toISOString(),
  };
}

function normalizeInquiryStatus(raw: unknown): InquiryStatus {
  const candidate = String(raw ?? 'new').trim().toLowerCase() as InquiryStatus;
  return VALID_INQUIRY_STATUSES.has(candidate) ? candidate : 'new';
}

function normalizeInquiryNotes(raw: unknown): string {
  return String(raw ?? '').slice(0, 2000);
}

function readLeadMetaMap(): Record<string, LeadMetaEntry> {
  try {
    if (!fs.existsSync(LEAD_META_FILE)) return {};
    const parsed = JSON.parse(fs.readFileSync(LEAD_META_FILE, 'utf8')) as Record<string, Partial<LeadMetaEntry>>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, LeadMetaEntry> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v && typeof v === 'object') {
        out[k] = {
          status: normalizeInquiryStatus(v.status),
          notes: normalizeInquiryNotes(v.notes),
          updated_at: v.updated_at ? String(v.updated_at) : new Date().toISOString(),
        };
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeLeadMetaMap(map: Record<string, LeadMetaEntry>): void {
  const dir = path.dirname(LEAD_META_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tempFile = `${LEAD_META_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(map, null, 2), 'utf8');
  fs.renameSync(tempFile, LEAD_META_FILE);
}

function isMissingInquiryColumnError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  if (err.code === '42703' || err.code === 'PGRST204') return true;
  const msg = String(err.message || '').toLowerCase();
  return msg.includes('column') && (msg.includes('status') || msg.includes('notes') || msg.includes('updated_at'));
}

// =============================================================================
// Silent Server-Side Email Forwarding (never exposes recipient email to client)
// =============================================================================
function getEmailTransportKind(): 'resend' | 'smtp' | 'gmail' | 'unconfigured' {
  if (String(process.env.RESEND_API_KEY || '').trim()) return 'resend';
  if (
    String(process.env.SMTP_HOST || '').trim() &&
    String(process.env.SMTP_USER || '').trim() &&
    String(process.env.SMTP_PASS || '').trim()
  ) {
    return 'smtp';
  }
  if (String(process.env.GMAIL_APP_PASSWORD || '').trim()) return 'gmail';
  return 'unconfigured';
}

function escapeEmailHtml(val: string): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderLine(val: string, maxLen = 180): string {
  return String(val ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function classifySubmissionType(topic: string, subject: string): string {
  const t = topic.toLowerCase();
  const s = subject.toLowerCase();
  if (t.includes('career') || s.includes('career application')) return 'Careers';
  if (s.includes('discovery call')) return 'Discovery Call';
  if (s.includes('scope estimate') || s.includes('blueprint')) return 'Scope Estimate';
  return 'Contact Form';
}

async function sendLeadNotificationEmail(
  inquiry: Inquiry,
  formType: string,
  countryName: string
): Promise<void> {
  const notifyTo = String(process.env.LEAD_NOTIFY_EMAIL || 'brinotech@gmail.com').trim();
  if (!notifyTo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notifyTo)) return;

  const transportKind = getEmailTransportKind();
  if (transportKind === 'unconfigured') {
    console.warn(
      '[Email Notify] Submission saved in Admin Panel, but GMAIL_APP_PASSWORD / SMTP / RESEND_API_KEY is not configured yet for inbox delivery.'
    );
    return;
  }

  const safeSubject = sanitizeHeaderLine(
    `[Brinotech ${formType}] ${inquiry.subject || inquiry.topic || 'New Inquiry'} — ${inquiry.name}`
  );
  const safeReplyTo = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(inquiry.email) ? inquiry.email : undefined;

  const textBody = [
    `New ${formType} submission received on Brinotech`,
    `--------------------------------------------------`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Track / Topic: ${inquiry.topic || 'General'}`,
    `Subject: ${inquiry.subject || 'Project Inquiry'}`,
    `Country: ${countryName}`,
    `Received: ${inquiry.created_at}`,
    `Inquiry ID: #${inquiry.id}`,
    ``,
    `Message:`,
    inquiry.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;color:#0f172a;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#fff;padding:18px 24px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fbac3b;margin-bottom:4px;">Brinotech Website Alert</div>
        <h2 style="margin:0;font-size:18px;">New ${escapeEmailHtml(formType)} Submission</h2>
      </div>
      <div style="padding:20px 24px;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <tr><td style="padding:5px 0;color:#64748b;width:130px;font-weight:600;">Name</td><td style="padding:5px 0;font-weight:700;">${escapeEmailHtml(inquiry.name)}</td></tr>
          <tr><td style="padding:5px 0;color:#64748b;font-weight:600;">Email</td><td style="padding:5px 0;"><a href="mailto:${escapeEmailHtml(inquiry.email)}" style="color:#0f172a;">${escapeEmailHtml(inquiry.email)}</a></td></tr>
          <tr><td style="padding:5px 0;color:#64748b;font-weight:600;">Track / Topic</td><td style="padding:5px 0;">${escapeEmailHtml(inquiry.topic || 'General')}</td></tr>
          <tr><td style="padding:5px 0;color:#64748b;font-weight:600;">Subject</td><td style="padding:5px 0;">${escapeEmailHtml(inquiry.subject || 'Project Inquiry')}</td></tr>
          <tr><td style="padding:5px 0;color:#64748b;font-weight:600;">Country</td><td style="padding:5px 0;">${escapeEmailHtml(countryName)}</td></tr>
          <tr><td style="padding:5px 0;color:#64748b;font-weight:600;">Received</td><td style="padding:5px 0;">${escapeEmailHtml(inquiry.created_at)} (#${inquiry.id})</td></tr>
        </table>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px;white-space:pre-wrap;">${escapeEmailHtml(inquiry.message)}</div>
      </div>
    </div>
  `.trim();

  try {
    if (transportKind === 'resend') {
      const apiKey = String(process.env.RESEND_API_KEY || '').trim();
      const fromAddr = String(process.env.MAIL_FROM || 'Brinotech Alerts <onboarding@resend.dev>').trim();
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [notifyTo],
          reply_to: safeReplyTo,
          subject: safeSubject,
          text: textBody,
          html: htmlBody,
        }),
      });
      if (!resp.ok) {
        console.error('[Email Notify] Resend error:', resp.status, await resp.text().catch(() => ''));
      }
      return;
    }

    if (transportKind === 'smtp') {
      const portNum = Number(process.env.SMTP_PORT) || 587;
      const smtpUser = String(process.env.SMTP_USER || '').trim();
      const transporter = nodemailer.createTransport({
        host: String(process.env.SMTP_HOST || '').trim(),
        port: portNum,
        secure: portNum === 465,
        auth: {
          user: smtpUser,
          pass: String(process.env.SMTP_PASS || '').trim(),
        },
      });
      await transporter.sendMail({
        from: String(process.env.MAIL_FROM || `Brinotech Website <${smtpUser}>`).trim(),
        to: notifyTo,
        replyTo: safeReplyTo,
        subject: safeSubject,
        text: textBody,
        html: htmlBody,
      });
      return;
    }

    // Gmail SMTP with 16-character App Password
    const gmailUser = String(process.env.GMAIL_USER || notifyTo).trim();
    const gmailPass = String(process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });
    await transporter.sendMail({
      from: `"Brinotech Website" <${gmailUser}>`,
      to: notifyTo,
      replyTo: safeReplyTo,
      subject: safeSubject,
      text: textBody,
      html: htmlBody,
    });
  } catch (err) {
    console.error('[Email Notify] Failed to send email notification:', err instanceof Error ? err.message : err);
  }
}

// =============================================================================
// Optional Silent Server-Side WhatsApp Forwarding (CallMeBot / Meta / Twilio)
// =============================================================================
function getWhatsAppTransportKind(): 'callmebot' | 'meta' | 'twilio' | 'unconfigured' {
  if (
    String(process.env.WHATSAPP_CALLMEBOT_PHONE || '').replace(/[^\d]/g, '') &&
    String(process.env.WHATSAPP_CALLMEBOT_APIKEY || '').trim()
  ) {
    return 'callmebot';
  }
  if (
    String(process.env.WHATSAPP_CLOUD_TOKEN || '').trim() &&
    String(process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim()
  ) {
    return 'meta';
  }
  if (
    String(process.env.TWILIO_ACCOUNT_SID || '').trim() &&
    String(process.env.TWILIO_AUTH_TOKEN || '').trim() &&
    String(process.env.TWILIO_WHATSAPP_FROM || '').trim()
  ) {
    return 'twilio';
  }
  return 'unconfigured';
}

async function sendLeadWhatsAppNotification(
  inquiry: Inquiry,
  formType: string,
  countryName: string
): Promise<void> {
  const callMeBotPhone = String(process.env.WHATSAPP_CALLMEBOT_PHONE || '').replace(/[^\d]/g, '');
  const callMeBotKey = String(process.env.WHATSAPP_CALLMEBOT_APIKEY || '').trim();
  const cloudToken = String(process.env.WHATSAPP_CLOUD_TOKEN || '').trim();
  const cloudPhoneId = String(process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const twilioSid = String(process.env.TWILIO_ACCOUNT_SID || '').trim();
  const twilioToken = String(process.env.TWILIO_AUTH_TOKEN || '').trim();
  const twilioFrom = String(process.env.TWILIO_WHATSAPP_FROM || '').trim();

  if (
    !(callMeBotPhone && callMeBotKey) &&
    !(cloudToken && cloudPhoneId) &&
    !(twilioSid && twilioToken && twilioFrom)
  ) {
    return;
  }

  const textBody = [
    `*Brinotech ${formType}* (#${inquiry.id})`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Track: ${inquiry.topic || 'General'}`,
    inquiry.subject ? `Scope: ${inquiry.subject}` : '',
    `Country: ${countryName}`,
    ``,
    inquiry.message,
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 1400);

  const cfg = await getSiteConfig().catch(() => ({ siteSettings: DEFAULT_SITE_SETTINGS }));
  const targetDigits = String(process.env.WHATSAPP_NOTIFY_TO || cfg.siteSettings.phone || '')
    .replace(/[^\d]/g, '');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    if (callMeBotPhone && callMeBotKey) {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        callMeBotPhone
      )}&text=${encodeURIComponent(textBody)}&apikey=${encodeURIComponent(callMeBotKey)}`;
      const resp = await fetch(url, { method: 'GET', signal: controller.signal });
      if (!resp.ok) {
        console.warn('[WhatsApp Notify] CallMeBot error:', resp.status);
      }
      return;
    }

    if (cloudToken && cloudPhoneId && targetDigits && /^[0-9]+$/.test(cloudPhoneId)) {
      const resp = await fetch(`https://graph.facebook.com/v20.0/${cloudPhoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cloudToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: targetDigits,
          type: 'text',
          text: { body: textBody },
        }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        console.warn('[WhatsApp Notify] Meta Cloud API error:', resp.status);
      }
      return;
    }

    if (twilioSid && twilioToken && twilioFrom && targetDigits && /^AC[a-zA-Z0-9]+$/.test(twilioSid)) {
      const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
      const form = new URLSearchParams({
        From: twilioFrom.startsWith('whatsapp:') ? twilioFrom : `whatsapp:${twilioFrom}`,
        To: `whatsapp:+${targetDigits}`,
        Body: textBody,
      });
      const resp = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: form.toString(),
        signal: controller.signal,
      });
      if (!resp.ok) {
        console.warn('[WhatsApp Notify] Twilio error:', resp.status);
      }
    }
  } catch (err) {
    console.warn('[WhatsApp Notify] Delivery failed:', err instanceof Error ? err.message : err);
  } finally {
    clearTimeout(timer);
  }
}

// =============================================================================
// Privacy-Friendly Analytics Store (no raw IPs persisted)
// =============================================================================
interface AnalyticsCounter {
  visits: number;
  clicks: number;
  submissions: number;
}

interface AnalyticsDailyBucket {
  visits: number;
  clicks: number;
  submissions: number;
  uniqueHashes: string[];
}

interface AnalyticsEventLog {
  ts: string;
  type: 'pageview' | 'click' | 'form_submit';
  path: string;
  label: string;
  country: string;
  formType?: string;
}

interface AnalyticsStore {
  totalVisits: number;
  totalClicks: number;
  totalSubmissions: number;
  byCountry: Record<string, AnalyticsCounter>;
  byPage: Record<string, AnalyticsCounter>;
  byClickTarget: Record<string, number>;
  byFormType: Record<string, number>;
  daily: Record<string, AnalyticsDailyBucket>;
  uniqueAllTime: string[];
  recentEvents: AnalyticsEventLog[];
}

const REGION_DISPLAY =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

function createEmptyAnalyticsStore(): AnalyticsStore {
  return {
    totalVisits: 0,
    totalClicks: 0,
    totalSubmissions: 0,
    byCountry: {},
    byPage: {},
    byClickTarget: {},
    byFormType: {},
    daily: {},
    uniqueAllTime: [],
    recentEvents: [],
  };
}

let analyticsCache: AnalyticsStore | null = null;
const analyticsRateMap = new Map<string, { count: number; resetAt: number }>();

function readAnalyticsStore(): AnalyticsStore {
  if (analyticsCache) return analyticsCache;
  try {
    if (fs.existsSync(ANALYTICS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf8')) as Partial<AnalyticsStore>;
      analyticsCache = {
        totalVisits: Number(parsed.totalVisits) || 0,
        totalClicks: Number(parsed.totalClicks) || 0,
        totalSubmissions: Number(parsed.totalSubmissions) || 0,
        byCountry: parsed.byCountry && typeof parsed.byCountry === 'object' ? parsed.byCountry : {},
        byPage: parsed.byPage && typeof parsed.byPage === 'object' ? parsed.byPage : {},
        byClickTarget: parsed.byClickTarget && typeof parsed.byClickTarget === 'object' ? parsed.byClickTarget : {},
        byFormType: parsed.byFormType && typeof parsed.byFormType === 'object' ? parsed.byFormType : {},
        daily: parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : {},
        uniqueAllTime: Array.isArray(parsed.uniqueAllTime) ? parsed.uniqueAllTime.slice(-5000) : [],
        recentEvents: Array.isArray(parsed.recentEvents) ? parsed.recentEvents.slice(0, 40) : [],
      };
      return analyticsCache;
    }
  } catch {
    // fall through to empty store
  }
  analyticsCache = createEmptyAnalyticsStore();
  return analyticsCache;
}

function writeAnalyticsStore(store: AnalyticsStore): void {
  analyticsCache = store;
  const dir = path.dirname(ANALYTICS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpFile = `${ANALYTICS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store), 'utf8');
  fs.renameSync(tmpFile, ANALYTICS_FILE);
}

function getCountryInfo(req: Request): { code: string; name: string } {
  const raw =
    req.headers['cf-ipcountry'] ||
    req.headers['x-vercel-ip-country'] ||
    req.headers['cloudfront-viewer-country'] ||
    req.headers['x-country-code'] ||
    req.headers['x-appengine-country'] ||
    req.headers['x-geo-country'] ||
    '';
  const code = String(Array.isArray(raw) ? raw[0] : raw).trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'ZZ' && code !== 'T1') {
    let name = code;
    try {
      name = REGION_DISPLAY?.of(code) || code;
    } catch {
      name = code;
    }
    return { code, name };
  }
  return { code: 'UNKNOWN', name: 'Unknown / Direct' };
}

function getVisitorHash(req: Request, dayKey?: string): string {
  const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = xff || req.socket.remoteAddress || 'unknown';
  const ua = String(req.headers['user-agent'] || '').slice(0, 200);
  const salt = SESSION_SECRET;
  const raw = dayKey ? `${dayKey}:${ip}:${ua}` : `${ip}:${ua}`;
  return crypto.createHmac('sha256', salt).update(raw).digest('hex').slice(0, 16);
}

function isBotUserAgent(ua: string): boolean {
  return /bot|crawl|spider|slurp|pingdom|uptime|render-keepalive|curl|wget|headless/i.test(ua);
}

function sanitizeTrackPath(raw: unknown): string {
  const clean = String(raw ?? '/').split('?')[0].split('#')[0].trim();
  if (!clean.startsWith('/')) return '/';
  const normalized = clean.replace(/\/+$/, '') || '/';
  return normalized.slice(0, 120);
}

function recordAnalyticsEvent(
  req: Request,
  payload: {
    type: 'pageview' | 'click' | 'form_submit';
    path: string;
    label: string;
    formType?: string;
  }
): void {
  const ua = String(req.headers['user-agent'] || '');
  if (payload.type !== 'form_submit' && isBotUserAgent(ua)) return;
  const cleanPath = sanitizeTrackPath(payload.path);
  if (cleanPath.startsWith('/admin')) return;

  const store = readAnalyticsStore();
  const dayKey = new Date().toISOString().slice(0, 10);
  const country = getCountryInfo(req);
  const label = String(payload.label || cleanPath).replace(/\s+/g, ' ').trim().slice(0, 80);

  if (!store.byCountry[country.code]) {
    store.byCountry[country.code] = { visits: 0, clicks: 0, submissions: 0 };
  }
  if (!store.byPage[cleanPath]) {
    store.byPage[cleanPath] = { visits: 0, clicks: 0, submissions: 0 };
  }
  if (!store.daily[dayKey]) {
    store.daily[dayKey] = { visits: 0, clicks: 0, submissions: 0, uniqueHashes: [] };
  }

  const dailyBucket = store.daily[dayKey];
  const dayHash = getVisitorHash(req, dayKey);
  const allHash = getVisitorHash(req);

  if (payload.type === 'pageview') {
    store.totalVisits += 1;
    store.byCountry[country.code].visits += 1;
    store.byPage[cleanPath].visits += 1;
    dailyBucket.visits += 1;
    if (!dailyBucket.uniqueHashes.includes(dayHash) && dailyBucket.uniqueHashes.length < 2000) {
      dailyBucket.uniqueHashes.push(dayHash);
    }
    if (!store.uniqueAllTime.includes(allHash)) {
      store.uniqueAllTime.push(allHash);
      if (store.uniqueAllTime.length > 5000) store.uniqueAllTime.shift();
    }
  } else if (payload.type === 'click') {
    store.totalClicks += 1;
    store.byCountry[country.code].clicks += 1;
    store.byPage[cleanPath].clicks += 1;
    dailyBucket.clicks += 1;
    if (label) {
      store.byClickTarget[label] = (store.byClickTarget[label] || 0) + 1;
      const keys = Object.keys(store.byClickTarget);
      if (keys.length > 200) {
        keys.sort((a, b) => store.byClickTarget[a] - store.byClickTarget[b]);
        delete store.byClickTarget[keys[0]];
      }
    }
  } else if (payload.type === 'form_submit') {
    store.totalSubmissions += 1;
    store.byCountry[country.code].submissions += 1;
    store.byPage[cleanPath].submissions += 1;
    dailyBucket.submissions += 1;
    const fType = payload.formType || 'Contact Form';
    store.byFormType[fType] = (store.byFormType[fType] || 0) + 1;
  }

  // Keep only last 30 daily buckets
  const sortedDays = Object.keys(store.daily).sort();
  if (sortedDays.length > 30) {
    sortedDays.slice(0, sortedDays.length - 30).forEach((oldDay) => delete store.daily[oldDay]);
  }

  store.recentEvents.unshift({
    ts: new Date().toISOString(),
    type: payload.type,
    path: cleanPath,
    label,
    country: country.name,
    ...(payload.formType ? { formType: payload.formType } : {}),
  });
  if (store.recentEvents.length > 40) store.recentEvents.length = 40;

  try {
    writeAnalyticsStore(store);
  } catch (err) {
    console.warn('[Analytics] Failed to persist event:', err instanceof Error ? err.message : err);
  }
}

function buildAnalyticsSummary() {
  const store = readAnalyticsStore();
  const totalCountryVisits = Object.values(store.byCountry).reduce((sum, c) => sum + c.visits, 0) || 0;

  const countries = Object.entries(store.byCountry)
    .map(([code, stats]) => {
      let name = code === 'UNKNOWN' ? 'Unknown / Direct' : code;
      if (code !== 'UNKNOWN') {
        try {
          name = REGION_DISPLAY?.of(code) || code;
        } catch {
          name = code;
        }
      }
      return {
        code,
        country: name,
        visits: stats.visits,
        clicks: stats.clicks,
        submissions: stats.submissions,
        sharePct: totalCountryVisits > 0 ? Math.round((stats.visits / totalCountryVisits) * 100) : 0,
      };
    })
    .sort((a, b) => b.visits - a.visits || b.submissions - a.submissions)
    .slice(0, 20);

  const pages = Object.entries(store.byPage)
    .map(([p, stats]) => ({
      path: p,
      visits: stats.visits,
      clicks: stats.clicks,
      submissions: stats.submissions,
    }))
    .sort((a, b) => b.visits - a.visits || b.clicks - a.clicks)
    .slice(0, 15);

  const topClicks = Object.entries(store.byClickTarget)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  const formBreakdown = Object.entries(store.byFormType)
    .map(([formType, count]) => ({ formType, count }))
    .sort((a, b) => b.count - a.count);

  const daily: Array<{ date: string; visits: number; uniqueVisitors: number; clicks: number; submissions: number }> = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const bucket = store.daily[key];
    daily.push({
      date: key,
      visits: bucket?.visits || 0,
      uniqueVisitors: bucket?.uniqueHashes.length || 0,
      clicks: bucket?.clicks || 0,
      submissions: bucket?.submissions || 0,
    });
  }

  const emailTransport = getEmailTransportKind();
  const whatsappTransport = getWhatsAppTransportKind();
  return {
    totalVisits: store.totalVisits,
    uniqueVisitors: store.uniqueAllTime.length,
    totalClicks: store.totalClicks,
    totalSubmissions: store.totalSubmissions,
    conversionRate:
      store.totalVisits > 0 ? Number(((store.totalSubmissions / store.totalVisits) * 100).toFixed(1)) : 0,
    emailForwardingActive: emailTransport !== 'unconfigured',
    emailTransport,
    whatsappForwardingActive: whatsappTransport !== 'unconfigured',
    whatsappTransport,
    countries,
    pages,
    topClicks,
    formBreakdown,
    daily,
    recentEvents: store.recentEvents.slice(0, 20),
  };
}

function normalizeInquiryRow(row: Record<string, unknown>, metaFallback?: LeadMetaEntry): Inquiry {
  const hasRowStatus = row.status !== undefined && row.status !== null && String(row.status).trim() !== '';
  const hasRowNotes = row.notes !== undefined && row.notes !== null;
  const hasRowUpdatedAt = row.updated_at !== undefined && row.updated_at !== null && String(row.updated_at).trim() !== '';
  return {
    id: Number(row.id),
    topic: String(row.topic ?? ''),
    subject: String(row.subject ?? ''),
    name: String(row.name ?? ''),
    email: String(row.email ?? ''),
    message: String(row.message ?? ''),
    created_at: row.created_at ? String(row.created_at) : new Date().toISOString(),
    status: hasRowStatus ? normalizeInquiryStatus(row.status) : metaFallback?.status || 'new',
    notes: hasRowNotes ? normalizeInquiryNotes(row.notes) : metaFallback?.notes || '',
    updated_at: hasRowUpdatedAt ? String(row.updated_at) : metaFallback?.updated_at,
  };
}

function toIsoTimestamp(raw?: string | null): string {
  const val = String(raw || '').trim();
  if (!val) return new Date().toISOString();
  const normalized = val.includes('T') ? val : `${val.replace(' ', 'T')}Z`;
  const ms = Date.parse(normalized);
  return Number.isFinite(ms) ? new Date(ms).toISOString() : new Date().toISOString();
}

function emptyToNull(val?: string | null): string | null {
  if (val === undefined || val === null) return null;
  const trimmed = String(val).trim();
  return trimmed ? trimmed : null;
}

let seedVerified = false;
let activeSeedPromise: Promise<void> | null = null;

async function ensureSupabaseSeeded(): Promise<void> {
  if (!supabase || seedVerified) return;
  if (activeSeedPromise) {
    await activeSeedPromise;
    return;
  }

  activeSeedPromise = (async () => {
    try {
      const localDb = readLocalDb();

      // 1. Seed projects only if Supabase projects table is completely empty
      const { count, error: countErr } = await supabase
        .from('projects')
        .select('id', { count: 'exact', head: true });

      if (countErr) {
        console.warn('[Supabase Seed] Could not check projects table:', countErr.message);
        return;
      }

      if ((count ?? 0) === 0 && localDb.projects.length > 0) {
        const rows = localDb.projects.map((p) => ({
          id: p.id,
          name: p.name,
          type: emptyToNull(p.type),
          client_country: emptyToNull(p.client_country),
          summary: p.summary,
          project_thumbnail: emptyToNull(p.project_thumbnail),
          year: p.year ?? null,
          technologies_used: emptyToNull(p.technologies_used),
          project_features: emptyToNull(p.project_features),
          project_screenshot_1: emptyToNull(p.project_screenshot_1),
          project_screenshot_2: emptyToNull(p.project_screenshot_2),
          project_screenshot_3: emptyToNull(p.project_screenshot_3),
          project_screenshot_4: emptyToNull(p.project_screenshot_4),
          project_screenshot_5: emptyToNull(p.project_screenshot_5),
          project_screenshot_6: emptyToNull(p.project_screenshot_6),
          project_screenshot_7: emptyToNull(p.project_screenshot_7),
          project_screenshot_8: emptyToNull(p.project_screenshot_8),
          project_screenshot_9: emptyToNull(p.project_screenshot_9),
          project_reviewer_name: emptyToNull(p.project_reviewer_name),
          project_reviewer_occupation: emptyToNull(p.project_reviewer_occupation),
          project_reviewer_testimonial: emptyToNull(p.project_reviewer_testimonial),
          created_at: toIsoTimestamp(p.created_at),
        }));

        const { error: seedErr } = await supabase
          .from('projects')
          .upsert(rows, { onConflict: 'id', ignoreDuplicates: true });

        if (seedErr) {
          console.error('[Supabase Seed] Failed to seed projects:', seedErr.message);
          return;
        }
        console.log(`[Supabase Seed] Seeded ${rows.length} portfolio projects from data/db.json.`);
      }

      // 2. Ensure site_settings singleton exists with defaults/local banners
      const { data: existingSettings, error: settingsCheckErr } = await supabase
        .from('site_settings')
        .select('id, banners')
        .eq('id', 1)
        .maybeSingle();

      if (!settingsCheckErr && !existingSettings) {
        await supabase.from('site_settings').upsert(
          {
            id: 1,
            phone: localDb.siteSettings.phone || DEFAULT_SITE_SETTINGS.phone,
            email: localDb.siteSettings.email || DEFAULT_SITE_SETTINGS.email,
            address: localDb.siteSettings.address || DEFAULT_SITE_SETTINGS.address,
            hours: localDb.siteSettings.hours || DEFAULT_SITE_SETTINGS.hours,
            facebook_url: localDb.siteSettings.facebookUrl || DEFAULT_SITE_SETTINGS.facebookUrl,
            linkedin_url: localDb.siteSettings.linkedinUrl || DEFAULT_SITE_SETTINGS.linkedinUrl,
            banners: localDb.banners || DEFAULT_BANNERS,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'id', ignoreDuplicates: true }
        );
      }

      seedVerified = true;
    } catch (err) {
      console.warn('[Supabase Seed] Unexpected error during seed check:', err);
    } finally {
      activeSeedPromise = null;
    }
  })();

  await activeSeedPromise;
}

async function fetchSiteConfigFromSupabase(): Promise<{ siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }> {
  if (!supabase) {
    const db = readLocalDb();
    return { siteSettings: db.siteSettings, banners: db.banners };
  }
  if (siteConfigRefreshPromise) return siteConfigRefreshPromise;

  siteConfigRefreshPromise = (async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('phone, email, address, hours, facebook_url, linkedin_url, banners')
        .eq('id', 1)
        .maybeSingle();

      if (error) {
        if (siteConfigCache?.value) {
          console.warn('[Supabase Fallback] Returning cached site settings:', error.message);
          siteConfigCache.expiresAt = Date.now() + 15_000;
          return siteConfigCache.value;
        }
        console.warn('[Supabase Fallback] Falling back to local site settings:', error.message);
        const db = readLocalDb();
        const fallback = { siteSettings: db.siteSettings, banners: db.banners };
        siteConfigCache = { value: fallback, expiresAt: Date.now() + 15_000 };
        return fallback;
      }

      const rawBanners =
        data?.banners && typeof data.banners === 'object' ? (data.banners as Partial<Record<BannerPageKey, string>>) : {};
      const banners: Record<BannerPageKey, string> = { ...DEFAULT_BANNERS };
      for (const key of VALID_BANNER_KEYS) {
        const candidate = rawBanners[key];
        if (typeof candidate === 'string' && candidate.trim()) {
          banners[key] = candidate.trim();
        }
      }

      const siteSettings: SiteSettings = {
        phone: data?.phone ? String(data.phone) : DEFAULT_SITE_SETTINGS.phone,
        email: data?.email ? String(data.email) : DEFAULT_SITE_SETTINGS.email,
        address: data?.address ? String(data.address) : DEFAULT_SITE_SETTINGS.address,
        hours: data?.hours ? String(data.hours) : DEFAULT_SITE_SETTINGS.hours,
        facebookUrl: data?.facebook_url ? String(data.facebook_url) : DEFAULT_SITE_SETTINGS.facebookUrl,
        linkedinUrl: data?.linkedin_url ? String(data.linkedin_url) : DEFAULT_SITE_SETTINGS.linkedinUrl,
      };

      const result = { siteSettings, banners };
      siteConfigCache = { value: result, expiresAt: Date.now() + DATA_CACHE_TTL_MS };
      return result;
    } finally {
      siteConfigRefreshPromise = null;
    }
  })();

  return siteConfigRefreshPromise;
}

async function getSiteConfig(): Promise<{ siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }> {
  if (!supabase) {
    const db = readLocalDb();
    return { siteSettings: db.siteSettings, banners: db.banners };
  }

  if (siteConfigCache) {
    if (siteConfigCache.expiresAt <= Date.now()) {
      void fetchSiteConfigFromSupabase().catch(() => {});
    }
    return siteConfigCache.value;
  }

  // Seed instantly from localDb on cold boot if available, and refresh from Supabase in background
  const db = readLocalDb();
  if (db.siteSettings && db.banners) {
    const initial = { siteSettings: db.siteSettings, banners: db.banners };
    siteConfigCache = { value: initial, expiresAt: 0 };
    void fetchSiteConfigFromSupabase().catch(() => {});
    return initial;
  }

  return fetchSiteConfigFromSupabase();
}

async function saveSiteSettings(nextSettings: SiteSettings): Promise<SiteSettings> {
  if (!supabase) {
    const db = readLocalDb();
    db.siteSettings = nextSettings;
    writeLocalDb(db);
    return db.siteSettings;
  }

  const { banners } = await getSiteConfig();
  const { error } = await supabase.from('site_settings').upsert(
    {
      id: 1,
      phone: nextSettings.phone,
      email: nextSettings.email,
      address: nextSettings.address,
      hours: nextSettings.hours,
      facebook_url: nextSettings.facebookUrl,
      linkedin_url: nextSettings.linkedinUrl,
      banners,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  if (error) {
    throw new Error(`Failed to update site settings in Supabase: ${error.message}`);
  }
  invalidateSiteConfigCache();
  return nextSettings;
}

async function saveBanners(nextBanners: Record<BannerPageKey, string>): Promise<Record<BannerPageKey, string>> {
  if (!supabase) {
    const db = readLocalDb();
    db.banners = nextBanners;
    writeLocalDb(db);
    return db.banners;
  }

  const { siteSettings } = await getSiteConfig();
  const { error } = await supabase.from('site_settings').upsert(
    {
      id: 1,
      phone: siteSettings.phone,
      email: siteSettings.email,
      address: siteSettings.address,
      hours: siteSettings.hours,
      facebook_url: siteSettings.facebookUrl,
      linkedin_url: siteSettings.linkedinUrl,
      banners: nextBanners,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  if (error) {
    throw new Error(`Failed to update banners in Supabase: ${error.message}`);
  }
  invalidateSiteConfigCache();
  return nextBanners;
}

async function fetchProjectsFromSupabase(): Promise<Project[]> {
  if (!supabase) {
    return sortProjectsDesc(readLocalDb().projects);
  }
  if (projectsRefreshPromise) return projectsRefreshPromise;

  projectsRefreshPromise = (async () => {
    try {
      let { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
        .order('id', { ascending: false });

      if (!error && (!data || data.length === 0) && !seedVerified && readLocalDb().projects.length > 0) {
        await ensureSupabaseSeeded();
        const retry = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })
          .order('id', { ascending: false });
        data = retry.data;
        error = retry.error;
      }

      if (error) {
        if (projectsCache?.value) {
          console.warn('[Supabase Fallback] Returning cached projects:', error.message);
          projectsCache.expiresAt = Date.now() + 15_000;
          return projectsCache.value;
        }
        console.warn('[Supabase Fallback] Falling back to local projects:', error.message);
        const fallback = sortProjectsDesc(readLocalDb().projects);
        projectsCache = { value: fallback, expiresAt: Date.now() + 15_000 };
        return fallback;
      }
      const normalized = (data || []).map((row) => normalizeProjectRow(row as Record<string, unknown>));
      projectsCache = { value: normalized, expiresAt: Date.now() + DATA_CACHE_TTL_MS };
      return normalized;
    } finally {
      projectsRefreshPromise = null;
    }
  })();

  return projectsRefreshPromise;
}

async function listProjects(): Promise<Project[]> {
  if (!supabase) {
    return sortProjectsDesc(readLocalDb().projects);
  }

  if (projectsCache) {
    if (projectsCache.expiresAt <= Date.now()) {
      void fetchProjectsFromSupabase().catch(() => {});
    }
    return projectsCache.value;
  }

  // Seed instantly from localDb on cold boot if available, and refresh from Supabase in background
  const localProjects = sortProjectsDesc(readLocalDb().projects);
  if (localProjects.length > 0) {
    projectsCache = { value: localProjects, expiresAt: 0 };
    void fetchProjectsFromSupabase().catch(() => {});
    return localProjects;
  }

  return fetchProjectsFromSupabase();
}

async function getProjectById(pk: number): Promise<Project | null> {
  if (!supabase) {
    return readLocalDb().projects.find((p) => p.id === pk) || null;
  }

  const { data, error } = await supabase.from('projects').select('*').eq('id', pk).maybeSingle();
  if (error) {
    throw new Error(`Failed to fetch project from Supabase: ${error.message}`);
  }
  return data ? normalizeProjectRow(data as Record<string, unknown>) : null;
}

async function createProjectRecord(payload: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
  if (!supabase) {
    const db = readLocalDb();
    const nextId = db.projects.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const created: Project = {
      id: nextId,
      ...payload,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    db.projects.unshift(created);
    writeLocalDb(db);
    return created;
  }

  const { data, error } = await supabase.from('projects').insert(payload).select('*').single();
  if (!error && data) {
    invalidateProjectsCache();
    return normalizeProjectRow(data as Record<string, unknown>);
  }

  // If explicit-ID seeding left Postgres identity sequence behind MAX(id), allocate MAX(id) + 1 safely
  if (error?.code === '23505') {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const { data: maxRow } = await supabase
        .from('projects')
        .select('id')
        .order('id', { ascending: false })
        .limit(1)
        .maybeSingle();
      const nextId = (maxRow?.id ? Number(maxRow.id) : 0) + 1 + attempt;
      const retry = await supabase
        .from('projects')
        .insert({ id: nextId, ...payload })
        .select('*')
        .single();
      if (!retry.error && retry.data) {
        invalidateProjectsCache();
        return normalizeProjectRow(retry.data as Record<string, unknown>);
      }
      if (retry.error?.code !== '23505') {
        throw new Error(`Failed to create project in Supabase: ${retry.error?.message || 'Unknown error'}`);
      }
    }
  }

  throw new Error(`Failed to create project in Supabase: ${error?.message || 'Unknown error'}`);
}

async function updateProjectRecord(
  pk: number,
  updates: Partial<Omit<Project, 'id' | 'created_at'>>
): Promise<Project | null> {
  if (!supabase) {
    const db = readLocalDb();
    const project = db.projects.find((p) => p.id === pk);
    if (!project) return null;
    Object.assign(project, updates);
    writeLocalDb(db);
    return project;
  }

  const { data, error } = await supabase.from('projects').update(updates).eq('id', pk).select('*').maybeSingle();
  if (error) {
    throw new Error(`Failed to update project in Supabase: ${error.message}`);
  }
  invalidateProjectsCache();
  return data ? normalizeProjectRow(data as Record<string, unknown>) : null;
}

async function deleteProjectRecord(pk: number): Promise<boolean> {
  if (!supabase) {
    const db = readLocalDb();
    const before = db.projects.length;
    db.projects = db.projects.filter((p) => p.id !== pk);
    if (db.projects.length === before) return false;
    writeLocalDb(db);
    return true;
  }

  const { data, error } = await supabase.from('projects').delete().eq('id', pk).select('id');
  if (error) {
    throw new Error(`Failed to delete project in Supabase: ${error.message}`);
  }
  invalidateProjectsCache();
  return Array.isArray(data) && data.length > 0;
}

async function listInquiries(): Promise<Inquiry[]> {
  if (!supabase) {
    return readLocalDb().inquiries.map((inq) => ({
      ...inq,
      status: normalizeInquiryStatus(inq.status),
      notes: normalizeInquiryNotes(inq.notes),
    }));
  }

  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch inquiries from Supabase: ${error.message}`);
  }
  const metaMap = readLeadMetaMap();
  return (data || []).map((row) => {
    const rec = row as Record<string, unknown>;
    return normalizeInquiryRow(rec, metaMap[String(rec.id)]);
  });
}

async function createInquiryRecord(payload: Omit<Inquiry, 'id' | 'created_at' | 'status' | 'notes' | 'updated_at'>): Promise<Inquiry> {
  if (!supabase) {
    const db = readLocalDb();
    const nextId = db.inquiries.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const nowIso = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const inquiry: Inquiry = {
      id: nextId,
      ...payload,
      status: 'new',
      notes: '',
      created_at: nowIso,
      updated_at: nowIso,
    };
    db.inquiries.unshift(inquiry);
    writeLocalDb(db);
    return inquiry;
  }

  const { data, error } = await supabase.from('inquiries').insert(payload).select('*').single();
  if (error || !data) {
    throw new Error(`Failed to save inquiry in Supabase: ${error?.message || 'Unknown error'}`);
  }
  return normalizeInquiryRow(data as Record<string, unknown>);
}

async function updateInquiryRecord(
  pk: number,
  updates: { status?: InquiryStatus; notes?: string }
): Promise<Inquiry | null> {
  const nowIso = new Date().toISOString();
  if (!supabase) {
    const db = readLocalDb();
    const idx = db.inquiries.findIndex((inq) => inq.id === pk);
    if (idx === -1) return null;
    const current = db.inquiries[idx];
    const next: Inquiry = {
      ...current,
      status: updates.status !== undefined ? updates.status : normalizeInquiryStatus(current.status),
      notes: updates.notes !== undefined ? updates.notes : normalizeInquiryNotes(current.notes),
      updated_at: nowIso,
    };
    db.inquiries[idx] = next;
    writeLocalDb(db);
    return next;
  }

  const patch: Record<string, unknown> = { updated_at: nowIso };
  if (updates.status !== undefined) patch.status = updates.status;
  if (updates.notes !== undefined) patch.notes = updates.notes;

  const { data, error } = await supabase.from('inquiries').update(patch).eq('id', pk).select('*').maybeSingle();
  if (!error) {
    if (!data) return null;
    return normalizeInquiryRow(data as Record<string, unknown>);
  }

  if (!isMissingInquiryColumnError(error)) {
    throw new Error(`Failed to update inquiry in Supabase: ${error.message}`);
  }

  // Fallback when Supabase `inquiries` table does not yet have status/notes/updated_at columns
  const { data: existing, error: fetchErr } = await supabase.from('inquiries').select('*').eq('id', pk).maybeSingle();
  if (fetchErr) {
    throw new Error(`Failed to read inquiry from Supabase: ${fetchErr.message}`);
  }
  if (!existing) return null;

  const metaMap = readLeadMetaMap();
  const prev = metaMap[String(pk)];
  const nextMeta: LeadMetaEntry = {
    status: updates.status !== undefined ? updates.status : prev?.status || 'new',
    notes: updates.notes !== undefined ? updates.notes : prev?.notes || '',
    updated_at: nowIso,
  };
  metaMap[String(pk)] = nextMeta;
  writeLeadMetaMap(metaMap);
  return normalizeInquiryRow(existing as Record<string, unknown>, nextMeta);
}

async function deleteInquiryRecord(pk: number): Promise<boolean> {
  if (!supabase) {
    const db = readLocalDb();
    const before = db.inquiries.length;
    db.inquiries = db.inquiries.filter((inq) => inq.id !== pk);
    if (db.inquiries.length === before) return false;
    writeLocalDb(db);
    return true;
  }

  const { data, error } = await supabase.from('inquiries').delete().eq('id', pk).select('id');
  if (error) {
    throw new Error(`Failed to delete inquiry in Supabase: ${error.message}`);
  }
  const metaMap = readLeadMetaMap();
  if (Object.prototype.hasOwnProperty.call(metaMap, String(pk))) {
    delete metaMap[String(pk)];
    writeLeadMetaMap(metaMap);
  }
  return Array.isArray(data) && data.length > 0;
}

async function getAdminAuthRecord(): Promise<AdminAuthRecord | null> {
  if (!supabase) {
    return readLocalDb().adminAuth || null;
  }

  const { data, error } = await supabase.from('admin_auth').select('salt, hash').eq('id', 1).maybeSingle();
  if (error) {
    throw new Error(`Failed to fetch admin auth state from Supabase: ${error.message}`);
  }
  if (data && data.salt && data.hash) {
    return { salt: String(data.salt), hash: String(data.hash) };
  }
  return null;
}

async function saveAdminAuthRecord(record: AdminAuthRecord): Promise<void> {
  if (!supabase) {
    const db = readLocalDb();
    db.adminAuth = record;
    writeLocalDb(db);
    return;
  }

  const { error } = await supabase.from('admin_auth').upsert(
    {
      id: 1,
      salt: record.salt,
      hash: record.hash,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  if (error) {
    throw new Error(`Failed to persist admin passcode in Supabase: ${error.message}`);
  }
}

function parsePositiveInt(raw: unknown): number | null {
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

function isSafeHttpOrRelativeUrl(val: string): boolean {
  if (!val) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  try {
    const u = new URL(val);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return /^[a-z0-9_./-]+$/i.test(val) && !val.includes('..');
  }
}

function isSafeExternalUrl(val: string): boolean {
  if (!val) return false;
  try {
    const u = new URL(val);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function resolveRequestOrigin(req: Request): string {
  const configured = String(process.env.APP_URL || '').trim();
  if (configured && isSafeExternalUrl(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const proto = forwardedProto || req.protocol || 'https';
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000')
    .split(',')[0]
    .trim();
  return `${proto}://${host}`;
}

function hashPasswordScrypt(password: string, saltHex?: string): AdminAuthRecord {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPasswordScrypt(password: string, record: AdminAuthRecord): boolean {
  const computed = crypto.scryptSync(password, record.salt, 64);
  const expected = Buffer.from(record.hash, 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function verifyEnvPasscode(candidate: string): boolean {
  const configured = String(process.env.ADMIN_PASSCODE || '').trim();
  if (!configured) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(configured);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function getAdminAuthMode(): Promise<'env' | 'claimed' | 'unclaimed'> {
  if (String(process.env.ADMIN_PASSCODE || '').trim()) return 'env';
  const record = await getAdminAuthRecord();
  return record && record.hash ? 'claimed' : 'unclaimed';
}

function parseCookies(req: Request): Record<string, string> {
  const header = String(req.headers.cookie || '');
  const out: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try {
        out[k] = decodeURIComponent(v);
      } catch {
        out[k] = v;
      }
    }
  }
  return out;
}

function signAdminSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function isValidAdminSession(req: Request): boolean {
  const authHeader = String(req.headers.authorization || '');
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const token = bearerToken || parseCookies(req)[ADMIN_COOKIE_NAME] || '';
  if (!token || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { role?: string; exp?: number };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function setAdminSessionCookie(req: Request, res: Response): void {
  const token = signAdminSessionToken();
  const isHttps = req.secure || String(req.headers['x-forwarded-proto'] || '').includes('https');
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'Max-Age=604800',
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearAdminSessionCookie(req: Request, res: Response): void {
  const isHttps = req.secure || String(req.headers['x-forwarded-proto'] || '').includes('https');
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'Max-Age=0',
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function verifySameOrigin(req: Request): boolean {
  const expectedHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const origin = req.headers.origin;
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      return Boolean(expectedHost && originHost === expectedHost);
    } catch {
      return false;
    }
  }
  const referer = req.headers.referer;
  if (referer) {
    try {
      const refererHost = new URL(referer).host;
      return Boolean(expectedHost && refererHost === expectedHost);
    } catch {
      return false;
    }
  }
  return true;
}

const authRateMap = new Map<string, { count: number; resetAt: number }>();
const contactRateMap = new Map<string, { count: number; resetAt: number }>();

function checkSlidingLimit(
  store: Map<string, { count: number; resetAt: number }>,
  key: string,
  maxHits: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (store.size > 2000) {
    for (const [k, v] of store.entries()) {
      if (v.resetAt <= now) store.delete(k);
    }
  }
  const existing = store.get(key);
  if (existing && existing.resetAt > now) {
    if (existing.count >= maxHits) {
      return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
    }
    existing.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  }
  store.set(key, { count: 1, resetAt: now + windowMs });
  return { allowed: true, retryAfterSec: 0 };
}

function isValidImageBuffer(buf: Buffer, mime: string): boolean {
  if (!buf || buf.length < 12) return false;
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (mime === 'image/gif') {
    const hdr = buf.subarray(0, 6).toString('ascii');
    return hdr === 'GIF87a' || hdr === 'GIF89a';
  }
  if (mime === 'image/webp') {
    return buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  return false;
}

const BLOCKED_PATH_PREFIXES = [
  '/data',
  '/scripts',
  '/views',
  '/.opt-cache',
  '/server.ts',
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/bun.lockb',
  '/tsconfig.json',
  '/vite.config.ts',
  '/metadata.json',
];

function isBlockedSensitivePath(rawPath: string): boolean {
  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
    // Catch double-encoded traversal/dotfile attempts
    if (decoded.includes('%')) {
      decoded = decodeURIComponent(decoded);
    }
  } catch {
    return true;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return true;
  if (/(^|\/)\.\.(\/|$)/.test(decoded)) return true;
  const normalized = path.posix.normalize(decoded.startsWith('/') ? decoded : `/${decoded}`);
  const lower = normalized.toLowerCase();
  if (lower.startsWith('/.well-known/')) return false;
  // Block raw /node_modules access always in prod; in dev allow only Vite's prebundled deps and client env module
  if (lower === '/node_modules' || lower.startsWith('/node_modules/')) {
    if (
      !IS_PROD &&
      (lower.startsWith('/node_modules/.vite/') || lower === '/node_modules/vite/dist/client/env.mjs')
    ) {
      return false;
    }
    return true;
  }
  if (/(^|\/)\.(env|git|hg|svn|htaccess|htpasswd|ds_store)/i.test(lower)) return true;
  for (const prefix of BLOCKED_PATH_PREFIXES) {
    if (lower === prefix || lower.startsWith(`${prefix}/`)) return true;
  }
  return false;
}

function requireAdminApi(req: Request, res: Response, next: NextFunction): void {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ error: 'Forbidden cross-origin request' });
    return;
  }
  if (!isValidAdminSession(req)) {
    res.status(401).json({ error: 'Admin authentication required' });
    return;
  }
  next();
}

const ALLOWED_IMAGE_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const uploadBanner = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const mime = String(file.mimetype || '').toLowerCase();
    if (ALLOWED_IMAGE_MIME_TO_EXT[mime]) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WebP, or GIF image files are allowed for banners.'));
    }
  },
});

const uploadProjectMedia = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 8 },
  fileFilter: (_req, file, cb) => {
    const mime = String(file.mimetype || '').toLowerCase();
    if (ALLOWED_IMAGE_MIME_TO_EXT[mime]) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WebP, or GIF image files are allowed for portfolio assets.'));
    }
  },
});

const handleProjectFiles = uploadProjectMedia.fields([
  { name: 'thumbnailFile', maxCount: 1 },
  { name: 'screenshotFiles', maxCount: 6 },
]);

async function persistUploadedImage(
  file: Express.Multer.File,
  folder: 'banners' | 'project_thumbnails' | 'project_screenshots',
  customPrefix?: string
): Promise<string> {
  const mime = String(file.mimetype || '').toLowerCase();
  if (!ALLOWED_IMAGE_MIME_TO_EXT[mime] || !isValidImageBuffer(file.buffer, mime)) {
    throw new Error('Invalid image file content. Upload a genuine JPG, PNG, WebP, or GIF image.');
  }
  const safeExt = ALLOWED_IMAGE_MIME_TO_EXT[mime];
  const baseSource = customPrefix || path.basename(file.originalname || 'asset', path.extname(file.originalname || ''));
  const cleanBase =
    baseSource
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .slice(0, 32) || 'asset';
  const uniqueSuffix = `${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const safeFilename = `${cleanBase}_${uniqueSuffix}${safeExt}`;

  if (supabase) {
    const objectPath = `${folder}/${safeFilename}`;
    const { error } = await supabase.storage.from(SUPABASE_STORAGE_BUCKET).upload(objectPath, file.buffer, {
      contentType: mime || 'image/jpeg',
      cacheControl: '2592000',
      upsert: false,
    });
    if (error) {
      throw new Error(`Supabase Storage upload failed: ${error.message}`);
    }
    const { data } = supabase.storage.from(SUPABASE_STORAGE_BUCKET).getPublicUrl(objectPath);
    if (!data?.publicUrl) {
      throw new Error('Failed to generate public URL for uploaded asset.');
    }
    return data.publicUrl;
  }

  // Local disk fallback ONLY when Supabase env vars are not configured
  const targetDir =
    folder === 'banners'
      ? BANNERS_UPLOAD_DIR
      : folder === 'project_thumbnails'
        ? THUMBS_UPLOAD_DIR
        : SHOTS_UPLOAD_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  const resolvedRoot = path.resolve(targetDir);
  const destPath = path.resolve(resolvedRoot, safeFilename);
  if (!destPath.startsWith(resolvedRoot + path.sep)) {
    throw new Error('Invalid asset upload path.');
  }
  fs.writeFileSync(destPath, file.buffer);
  return folder === 'banners' ? `/media/banners/${safeFilename}` : `${folder}/${safeFilename}`;
}

const COMPRESSIBLE_MIME: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

const ASSET_ROUTE_ROOTS: Array<[string, string]> = [
  ...(IS_PROD ? [['/assets/', path.join(ROOT_DIR, 'dist', 'assets')] as [string, string]] : []),
  ['/static/', path.join(ROOT_DIR, 'static')],
  ['/media/', path.join(ROOT_DIR, 'static', 'media')],
  ['/images/', path.join(ROOT_DIR, 'static', 'images')],
  ['/src/assets/', path.join(ROOT_DIR, 'src', 'assets')],
  ['/assets/', path.join(ROOT_DIR, 'public', 'assets')],
];

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.set('etag', 'strong');

  // Hard security gate: block private data, server source, config files, and dotfiles before static/Vite handlers
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (isBlockedSensitivePath(req.path) || isBlockedSensitivePath(req.originalUrl.split('?')[0] || '/')) {
      res.status(404).end();
      return;
    }
    next();
  });

  // Security headers (iframe-compatible: no X-Frame-Options)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    const isHttps = req.secure || String(req.headers['x-forwarded-proto'] || '').includes('https');
    if (isHttps) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    if (req.path.startsWith('/api/')) {
      res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    }
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob: https:",
        "connect-src 'self' https://*.supabase.co https://fonts.googleapis.com https://fonts.gstatic.com",
        "worker-src 'self' blob:",
        "manifest-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ')
    );
    next();
  });

  app.use(express.urlencoded({ extended: true, limit: '100kb' }));
  app.use(express.json({ limit: '100kb' }));

  // Zero-latency WebP negotiation & RAM-cached compressed static assets
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const reqPath = req.path;
    let diskFile: string | null = null;
    for (const [prefix, dirRoot] of ASSET_ROUTE_ROOTS) {
      if (reqPath.startsWith(prefix)) {
        try {
          const rel = decodeURIComponent(reqPath.slice(prefix.length));
          const resolvedRoot = path.resolve(dirRoot);
          const candidate = path.resolve(resolvedRoot, rel);
          if (candidate.startsWith(resolvedRoot + path.sep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            diskFile = candidate;
            break;
          }
        } catch {
          // ignore malformed URI sequences cleanly
        }
      }
    }
    if (!diskFile) {
      next();
      return;
    }

    const ext = path.extname(diskFile).toLowerCase();

    if ((ext === '.jpg' || ext === '.jpeg' || ext === '.png') && String(req.headers.accept || '').includes('image/webp')) {
      const sidecarWebpPath = `${diskFile}.webp`;
      const relFromRoot = path.relative(ROOT_DIR, diskFile);
      const optWebpPath = path.join(OPT_CACHE_DIR, relFromRoot + '.webp');
      const webpPath = fs.existsSync(sidecarWebpPath) ? sidecarWebpPath : optWebpPath;
      let cachedWebp = webpMemoryCache.get(webpPath);
      if (!cachedWebp && fs.existsSync(webpPath)) {
        const buf = fs.readFileSync(webpPath);
        cachedWebp = { buf, etag: `"w-${buf.length}-${path.basename(webpPath)}"` };
        webpMemoryCache.set(webpPath, cachedWebp);
      }
      if (cachedWebp) {
        res.setHeader('Content-Type', 'image/webp');
        res.setHeader('Vary', 'Accept');
        res.setHeader('Cache-Control', 'public, max-age=2592000');
        res.setHeader('ETag', cachedWebp.etag);
        if (req.headers['if-none-match'] === cachedWebp.etag) {
          res.status(304).end();
          return;
        }
        res.send(cachedWebp.buf);
        return;
      }
    }

    const mime = COMPRESSIBLE_MIME[ext];
    if (!mime) {
      next();
      return;
    }

    let entry = staticAssetCache.get(diskFile);
    if (!entry) {
      if (!fs.existsSync(diskFile) || !fs.statSync(diskFile).isFile()) {
        next();
        return;
      }
      const raw = fs.readFileSync(diskFile);
      const gz = zlib.gzipSync(raw, { level: 6 });
      const br = zlib.brotliCompressSync(raw, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
      });
      entry = {
        raw,
        gz,
        br,
        contentType: mime,
        etag: `"s-${raw.length}-${fs.statSync(diskFile).mtimeMs.toFixed(0)}"`,
      };
      staticAssetCache.set(diskFile, entry);
    }

    res.setHeader('Content-Type', entry.contentType);
    res.setHeader('Vary', 'Accept-Encoding');
    const isHashedBundle = reqPath.startsWith('/assets/') && /-[A-Za-z0-9_-]{6,}\./.test(path.basename(diskFile));
    res.setHeader(
      'Cache-Control',
      req.query.v || isHashedBundle ? 'public, max-age=31536000, immutable' : 'public, max-age=604800'
    );
    res.setHeader('ETag', entry.etag);

    if (req.headers['if-none-match'] === entry.etag) {
      res.status(304).end();
      return;
    }

    const enc = String(req.headers['accept-encoding'] || '');
    if (enc.includes('br')) {
      res.setHeader('Content-Encoding', 'br');
      res.send(entry.br);
    } else if (enc.includes('gzip')) {
      res.setHeader('Content-Encoding', 'gzip');
      res.send(entry.gz);
    } else {
      res.send(entry.raw);
    }
  });

  const longStaticOpts = { maxAge: '30d', etag: true, lastModified: true };
  const mediaStaticOpts = { maxAge: '7d', etag: true, lastModified: true };
  app.use('/static', express.static(path.join(ROOT_DIR, 'static'), longStaticOpts));
  app.use('/media', express.static(path.join(ROOT_DIR, 'static', 'media'), mediaStaticOpts));
  app.use('/images', express.static(path.join(ROOT_DIR, 'static', 'images'), longStaticOpts));
  app.use('/src/assets', express.static(path.join(ROOT_DIR, 'src', 'assets'), longStaticOpts));
  app.use('/assets', express.static(path.join(ROOT_DIR, 'public', 'assets'), longStaticOpts));
  app.use(express.static(path.join(ROOT_DIR, 'public'), { index: false, maxAge: '7d', etag: true }));

  // Trailing-slash 301 canonicalization (never split PageRank across /services and /services/)
  app.use((req: Request, res: Response, next: NextFunction) => {
    if ((req.method === 'GET' || req.method === 'HEAD') && req.path.length > 1 && req.path.endsWith('/') && !req.path.startsWith('/api/')) {
      const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      const target = `${req.path.replace(/\/+$/, '') || '/'}${qs}`;
      res.redirect(301, target);
      return;
    }
    next();
  });

  // Search Engine, Security & Generative AI (GEO) Discovery Endpoints
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    sendCompressedPayload(req, res, 200, 'text/plain; charset=utf-8', buildRobotsTxt(origin), 'public, max-age=3600');
  });

  app.get('/.well-known/security.txt', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const origin = resolveRequestOrigin(req);
      const { siteSettings } = await getSiteConfig();
      const securityBody = [
        `Contact: mailto:${siteSettings.email || 'info@brinotech.net'}`,
        `Canonical: ${origin}/.well-known/security.txt`,
        'Preferred-Languages: en, bn',
        `Policy: ${origin}/privacy`,
        'Expires: 2028-12-31T23:59:59.000Z',
        '',
      ].join('\n');
      sendCompressedPayload(req, res, 200, 'text/plain; charset=utf-8', securityBody, 'public, max-age=86400');
    } catch (err) {
      next(err);
    }
  });

  app.get('/sitemap.xml', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const origin = resolveRequestOrigin(req);
      const [projects, { banners }] = await Promise.all([listProjects(), getSiteConfig()]);
      sendCompressedPayload(
        req,
        res,
        200,
        'application/xml; charset=utf-8',
        buildSitemapXml(origin, projects, banners),
        'public, max-age=3600'
      );
    } catch (err) {
      next(err);
    }
  });

  app.get('/llms.txt', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const origin = resolveRequestOrigin(req);
      const [projects, { siteSettings }] = await Promise.all([listProjects(), getSiteConfig()]);
      sendCompressedPayload(
        req,
        res,
        200,
        'text/plain; charset=utf-8',
        buildLlmsTxt(origin, projects, siteSettings, false),
        'public, max-age=3600'
      );
    } catch (err) {
      next(err);
    }
  });

  app.get('/llms-full.txt', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const origin = resolveRequestOrigin(req);
      const [projects, { siteSettings }] = await Promise.all([listProjects(), getSiteConfig()]);
      sendCompressedPayload(
        req,
        res,
        200,
        'text/plain; charset=utf-8',
        buildLlmsTxt(origin, projects, siteSettings, true),
        'public, max-age=3600'
      );
    } catch (err) {
      next(err);
    }
  });

  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  // Render / Load-Balancer Health Checks
  app.get(['/api/health', '/healthz'], (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ok: true,
      service: 'brinotech',
      timestamp: new Date().toISOString(),
      storage: supabase ? 'supabase' : 'local-json',
    });
  });

  // Public Bootstrap & Content REST APIs
  app.get('/api/bootstrap', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const [projects, { banners, siteSettings }] = await Promise.all([listProjects(), getSiteConfig()]);
      res.setHeader('X-Brino-App', '1');
      sendCompressedPayload(
        req,
        res,
        200,
        'application/json; charset=utf-8',
        JSON.stringify({ projects, banners, siteSettings }),
        'no-cache'
      );
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/banners', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const { banners } = await getSiteConfig();
      res.json(banners);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/settings', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const { siteSettings } = await getSiteConfig();
      res.json(siteSettings);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/projects', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json(await listProjects());
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/projects/:pk', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pk = parsePositiveInt(req.params.pk);
      if (!pk) {
        res.status(400).json({ error: 'Invalid project id' });
        return;
      }
      const project = await getProjectById(pk);
      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json(project);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/track/event', (req: Request, res: Response) => {
    const ipHash = getVisitorHash(req);
    const now = Date.now();
    const bucket = analyticsRateMap.get(ipHash);
    if (bucket && bucket.resetAt > now) {
      if (bucket.count >= 60) {
        res.status(204).end();
        return;
      }
      bucket.count += 1;
    } else {
      analyticsRateMap.set(ipHash, { count: 1, resetAt: now + 60_000 });
      if (analyticsRateMap.size > 1000) {
        for (const [k, v] of analyticsRateMap.entries()) {
          if (v.resetAt <= now) analyticsRateMap.delete(k);
        }
      }
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const evType = body.type === 'click' ? 'click' : body.type === 'pageview' ? 'pageview' : null;
    if (!evType) {
      res.status(204).end();
      return;
    }
    recordAnalyticsEvent(req, {
      type: evType,
      path: String(body.path ?? '/'),
      label: String(body.label ?? ''),
    });
    res.status(204).end();
  });

  app.post('/api/contact', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limitCheck = checkSlidingLimit(contactRateMap, getVisitorHash(req), 6, 10 * 60_000);
      if (!limitCheck.allowed) {
        res.setHeader('Retry-After', String(limitCheck.retryAfterSec));
        res.status(429).json({ error: 'Too many submissions. Please wait a few minutes and try again.' });
        return;
      }

      const topic = String(req.body?.topic ?? '').trim().slice(0, 120);
      const subject = String(req.body?.subject ?? '').trim().slice(0, 220);
      const name = String(req.body?.name ?? '').trim().slice(0, 140);
      const email = String(req.body?.email ?? '').trim().slice(0, 180);
      const message = String(req.body?.message ?? '').trim().slice(0, 6000);

      if (!name || !email || !message) {
        res.status(400).json({ error: 'Name, email, and message are required.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }

      const inquiry = await createInquiryRecord({ topic, subject, name, email, message });
      const formType = classifySubmissionType(topic, subject);
      const countryInfo = getCountryInfo(req);
      const sourcePath =
        formType === 'Careers' ? '/careers' : formType === 'Contact Form' ? '/contact' : String(req.body?.path || '/');

      recordAnalyticsEvent(req, {
        type: 'form_submit',
        path: sourcePath,
        label: formType,
        formType,
      });

      // Silently forward submission to the configured server-side inbox (e.g. brinotech@gmail.com) & optional WhatsApp alert
      void sendLeadNotificationEmail(inquiry, formType, countryInfo.name);
      void sendLeadWhatsAppNotification(inquiry, formType, countryInfo.name);

      res.status(201).json({ success: true, message: 'Your message was sent successfully.' });
    } catch (err) {
      next(err);
    }
  });

  // Admin Auth APIs
  app.get('/api/admin/session', async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        isAuthenticated: isValidAdminSession(req),
        authMode: await getAdminAuthMode(),
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/setup', async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!verifySameOrigin(req)) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }
      const limitCheck = checkSlidingLimit(authRateMap, `setup:${getVisitorHash(req)}`, 8, 15 * 60_000);
      if (!limitCheck.allowed) {
        res.setHeader('Retry-After', String(limitCheck.retryAfterSec));
        res.status(429).json({ error: 'Too many setup attempts. Please wait and try again.' });
        return;
      }
      if ((await getAdminAuthMode()) !== 'unclaimed') {
        res.status(409).json({ error: 'Admin passcode is already configured.' });
        return;
      }
      const password = String(req.body?.password ?? '');
      const confirm = String(req.body?.confirmPassword ?? '');
      if (password.length < 8) {
        res.status(400).json({ error: 'Please choose a passcode of at least 8 characters.' });
        return;
      }
      if (password !== confirm) {
        res.status(400).json({ error: 'Passcodes do not match.' });
        return;
      }
      await saveAdminAuthRecord(hashPasswordScrypt(password));
      setAdminSessionCookie(req, res);
      res.json({ success: true, isAuthenticated: true, authMode: 'claimed' });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!verifySameOrigin(req)) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }
      const limitCheck = checkSlidingLimit(authRateMap, `login:${getVisitorHash(req)}`, 8, 15 * 60_000);
      if (!limitCheck.allowed) {
        res.setHeader('Retry-After', String(limitCheck.retryAfterSec));
        res.status(429).json({ error: 'Too many sign-in attempts. Please wait 15 minutes and try again.' });
        return;
      }
      const password = String(req.body?.password ?? '');
      const mode = await getAdminAuthMode();
      if (mode === 'unclaimed') {
        res.status(400).json({ error: 'Admin passcode not set yet.' });
        return;
      }
      let valid = false;
      if (mode === 'env') {
        valid = verifyEnvPasscode(password);
      } else {
        const record = await getAdminAuthRecord();
        if (record) {
          valid = verifyPasswordScrypt(password, record);
        }
      }
      if (!valid) {
        res.status(401).json({ error: 'Incorrect admin passcode.' });
        return;
      }
      authRateMap.delete(`login:${getVisitorHash(req)}`);
      setAdminSessionCookie(req, res);
      res.json({ success: true, isAuthenticated: true, authMode: mode });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    clearAdminSessionCookie(req, res);
    res.json({ success: true, isAuthenticated: false });
  });

  // Protected Admin CRUD APIs
  app.put('/api/settings', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { siteSettings: current } = await getSiteConfig();
      const phone = String(req.body?.phone ?? current.phone).trim().slice(0, 60);
      const email = String(req.body?.email ?? current.email).trim().slice(0, 180);
      const address = String(req.body?.address ?? current.address).trim().slice(0, 260);
      const hours = String(req.body?.hours ?? current.hours).trim().slice(0, 160);
      const facebookUrl = String(req.body?.facebookUrl ?? current.facebookUrl).trim().slice(0, 300);
      const linkedinUrl = String(req.body?.linkedinUrl ?? current.linkedinUrl).trim().slice(0, 300);

      if (!phone || !email || !address) {
        res.status(400).json({ error: 'Phone number, email, and office address are required.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }
      const updated = await saveSiteSettings({
        phone,
        email,
        address,
        hours: hours || current.hours,
        facebookUrl: isSafeExternalUrl(facebookUrl) ? facebookUrl : current.facebookUrl,
        linkedinUrl: isSafeExternalUrl(linkedinUrl) ? linkedinUrl : current.linkedinUrl,
      });
      res.json({ success: true, siteSettings: updated });
    } catch (err) {
      next(err);
    }
  });

  app.post(
    '/api/admin/banners/:page',
    requireAdminApi,
    uploadBanner.single('bannerFile'),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const page = String(req.params.page) as BannerPageKey;
        if (!VALID_BANNER_KEYS.includes(page)) {
          res.status(400).json({ error: 'Invalid banner page key' });
          return;
        }
        const { banners } = await getSiteConfig();
        const nextBanners = { ...banners };

        if (req.file) {
          nextBanners[page] = await persistUploadedImage(req.file, 'banners', `banner_${page}`);
        } else if (typeof req.body?.bannerUrl === 'string' && req.body.bannerUrl.trim()) {
          const url = req.body.bannerUrl.trim();
          if (!isSafeHttpOrRelativeUrl(url)) {
            res.status(400).json({ error: 'Invalid banner URL. Use /path or https:// URL.' });
            return;
          }
          nextBanners[page] = url;
        } else {
          res.status(400).json({ error: 'Provide an image file or valid image URL.' });
          return;
        }

        const saved = await saveBanners(nextBanners);
        res.json({ success: true, banners: saved });
      } catch (err) {
        next(err);
      }
    }
  );

  app.post('/api/admin/banners/:page/reset', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = String(req.params.page) as BannerPageKey;
      if (!VALID_BANNER_KEYS.includes(page)) {
        res.status(400).json({ error: 'Invalid banner page key' });
        return;
      }
      const { banners } = await getSiteConfig();
      const nextBanners = { ...banners, [page]: DEFAULT_BANNERS[page] };
      const saved = await saveBanners(nextBanners);
      res.json({ success: true, banners: saved });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/projects', requireAdminApi, handleProjectFiles, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const name = String(req.body?.name ?? '').trim();
      const summary = String(req.body?.summary ?? '').trim();
      if (!name || !summary) {
        res.status(400).json({ error: 'Project name and summary are required.' });
        return;
      }

      const yearVal = req.body?.year ? Number(req.body.year) : null;
      const filesMap = (req.files || {}) as Record<string, Express.Multer.File[]>;
      const thumbFile = filesMap.thumbnailFile?.[0];
      const shotFiles = filesMap.screenshotFiles || [];

      const manualThumb = String(req.body?.project_thumbnail ?? '').trim();
      const resolvedThumb = thumbFile
        ? await persistUploadedImage(thumbFile, 'project_thumbnails')
        : isSafeHttpOrRelativeUrl(manualThumb)
          ? manualThumb
          : null;

      const shotUrls = await Promise.all(
        shotFiles.map((f) => persistUploadedImage(f, 'project_screenshots'))
      );

      const newProject = await createProjectRecord({
        name,
        type: String(req.body?.type ?? '').trim() || null,
        client_country: String(req.body?.client_country ?? '').trim() || null,
        summary,
        project_thumbnail: resolvedThumb,
        year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
        technologies_used: String(req.body?.technologies_used ?? '').trim() || null,
        project_features: String(req.body?.project_features ?? '').trim() || null,
        project_screenshot_1: shotUrls[0] || null,
        project_screenshot_2: shotUrls[1] || null,
        project_screenshot_3: shotUrls[2] || null,
        project_screenshot_4: shotUrls[3] || null,
        project_screenshot_5: shotUrls[4] || null,
        project_screenshot_6: shotUrls[5] || null,
        project_screenshot_7: null,
        project_screenshot_8: null,
        project_screenshot_9: null,
        project_reviewer_name: String(req.body?.project_reviewer_name ?? '').trim() || null,
        project_reviewer_occupation: String(req.body?.project_reviewer_occupation ?? '').trim() || null,
        project_reviewer_testimonial: String(req.body?.project_reviewer_testimonial ?? '').trim() || null,
      });

      const projects = await listProjects();
      res.status(201).json({ success: true, project: newProject, projects });
    } catch (err) {
      next(err);
    }
  });

  app.put('/api/admin/projects/:pk', requireAdminApi, handleProjectFiles, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pk = parsePositiveInt(req.params.pk);
      if (!pk) {
        res.status(400).json({ error: 'Invalid project id.' });
        return;
      }

      const existing = await getProjectById(pk);
      if (!existing) {
        res.status(404).json({ error: 'Project not found.' });
        return;
      }

      const filesMap = (req.files || {}) as Record<string, Express.Multer.File[]>;
      const thumbFile = filesMap.thumbnailFile?.[0];
      const shotFiles = filesMap.screenshotFiles || [];

      const manualThumb = String(req.body?.project_thumbnail ?? '').trim();
      let nextThumb = existing.project_thumbnail;
      if (thumbFile) {
        nextThumb = await persistUploadedImage(thumbFile, 'project_thumbnails');
      } else if (manualThumb && isSafeHttpOrRelativeUrl(manualThumb)) {
        nextThumb = manualThumb;
      }

      const yearVal = req.body?.year ? Number(req.body.year) : null;
      const updates: Partial<Omit<Project, 'id' | 'created_at'>> = {
        name: String(req.body?.name ?? '').trim() || existing.name,
        client_country: String(req.body?.client_country ?? '').trim() || null,
        type: String(req.body?.type ?? '').trim() || null,
        year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
        summary: String(req.body?.summary ?? '').trim() || existing.summary,
        project_thumbnail: nextThumb,
        technologies_used: String(req.body?.technologies_used ?? '').trim() || null,
        project_features: String(req.body?.project_features ?? '').trim() || null,
        project_reviewer_name: String(req.body?.project_reviewer_name ?? '').trim() || null,
        project_reviewer_occupation: String(req.body?.project_reviewer_occupation ?? '').trim() || null,
        project_reviewer_testimonial: String(req.body?.project_reviewer_testimonial ?? '').trim() || null,
      };

      if (shotFiles.length > 0) {
        const newShots = await Promise.all(shotFiles.map((f) => persistUploadedImage(f, 'project_screenshots')));
        updates.project_screenshot_1 = newShots[0] || null;
        updates.project_screenshot_2 = newShots[1] || null;
        updates.project_screenshot_3 = newShots[2] || null;
        updates.project_screenshot_4 = newShots[3] || null;
        updates.project_screenshot_5 = newShots[4] || null;
        updates.project_screenshot_6 = newShots[5] || null;
      }

      const updated = await updateProjectRecord(pk, updates);
      if (!updated) {
        res.status(404).json({ error: 'Project not found.' });
        return;
      }
      const projects = await listProjects();
      res.json({ success: true, project: updated, projects });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/projects', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const name = String(req.body?.name ?? '').trim();
      const summary = String(req.body?.summary ?? '').trim();
      if (!name || !summary) {
        res.status(400).json({ error: 'name and summary are required' });
        return;
      }
      const thumb = req.body?.project_thumbnail ? String(req.body.project_thumbnail).trim() : '';
      const yearVal = req.body?.year ? Number(req.body.year) : null;
      const newProject = await createProjectRecord({
        name,
        type: req.body?.type ? String(req.body.type) : null,
        client_country: req.body?.client_country ? String(req.body.client_country) : null,
        summary,
        project_thumbnail: isSafeHttpOrRelativeUrl(thumb) ? thumb : null,
        year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
        technologies_used: req.body?.technologies_used ? String(req.body.technologies_used) : null,
        project_features: req.body?.project_features ? String(req.body.project_features) : null,
        project_screenshot_1: null,
        project_screenshot_2: null,
        project_screenshot_3: null,
        project_screenshot_4: null,
        project_screenshot_5: null,
        project_screenshot_6: null,
        project_screenshot_7: null,
        project_screenshot_8: null,
        project_screenshot_9: null,
        project_reviewer_name: req.body?.project_reviewer_name ? String(req.body.project_reviewer_name) : null,
        project_reviewer_occupation: req.body?.project_reviewer_occupation ? String(req.body.project_reviewer_occupation) : null,
        project_reviewer_testimonial: req.body?.project_reviewer_testimonial ? String(req.body.project_reviewer_testimonial) : null,
      });
      res.status(201).json(newProject);
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/projects/:pk', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pk = parsePositiveInt(req.params.pk);
      if (!pk) {
        res.status(400).json({ error: 'Invalid project id' });
        return;
      }
      const deleted = await deleteProjectRecord(pk);
      if (!deleted) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      const projects = await listProjects();
      res.json({ deleted: pk, projects });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/analytics', requireAdminApi, (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(buildAnalyticsSummary());
  });

  app.delete('/api/admin/analytics/reset', requireAdminApi, (_req: Request, res: Response) => {
    writeAnalyticsStore(createEmptyAnalyticsStore());
    res.json(buildAnalyticsSummary());
  });

  app.get('/api/inquiries', requireAdminApi, async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json(await listInquiries());
    } catch (err) {
      next(err);
    }
  });

  app.patch('/api/admin/inquiries/:pk', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pk = parsePositiveInt(req.params.pk);
      if (!pk) {
        res.status(400).json({ error: 'Invalid inquiry id' });
        return;
      }
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const updates: { status?: InquiryStatus; notes?: string } = {};

      if (body.status !== undefined) {
        const candidate = String(body.status).trim().toLowerCase() as InquiryStatus;
        if (!VALID_INQUIRY_STATUSES.has(candidate)) {
          res.status(400).json({ error: 'Invalid lead status. Allowed: new, contacted, qualified, won, archived.' });
          return;
        }
        updates.status = candidate;
      }

      if (body.notes !== undefined) {
        if (typeof body.notes !== 'string') {
          res.status(400).json({ error: 'Notes must be text.' });
          return;
        }
        if (body.notes.length > 2000) {
          res.status(400).json({ error: 'Notes cannot exceed 2000 characters.' });
          return;
        }
        updates.notes = body.notes;
      }

      if (updates.status === undefined && updates.notes === undefined) {
        res.status(400).json({ error: 'Provide status or notes to update.' });
        return;
      }

      const updated = await updateInquiryRecord(pk, updates);
      if (!updated) {
        res.status(404).json({ error: 'Inquiry not found' });
        return;
      }
      res.json({ inquiry: updated, inquiries: await listInquiries() });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/inquiries/:pk', requireAdminApi, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pk = parsePositiveInt(req.params.pk);
      if (!pk) {
        res.status(400).json({ error: 'Invalid inquiry id' });
        return;
      }
      const deleted = await deleteInquiryRecord(pk);
      if (!deleted) {
        res.status(404).json({ error: 'Inquiry not found' });
        return;
      }
      res.json({ deleted: pk, inquiries: await listInquiries() });
    } catch (err) {
      next(err);
    }
  });

  // Multer & API Error Handler (never expose internal stack traces or DB errors)
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      const isUploadOrValidationErr =
        err instanceof multer.MulterError ||
        /only .* allowed/i.test(err.message || '') ||
        /invalid/i.test(err.message || '') ||
        /entity too large/i.test(err.message || '');
      if (!isUploadOrValidationErr) {
        console.error('[API Error]', req.method, req.path, err.message);
      }
      res.status(isUploadOrValidationErr ? 400 : 500).json({
        error: isUploadOrValidationErr ? err.message || 'Invalid request' : 'Internal server error',
      });
      return;
    }
    next(err);
  });

  const httpServer = http.createServer(app);

  // Mount Vite Dev Middleware or Production Static Bundle
  let viteServer: import('vite').ViteDevServer | null = null;
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    viteServer = await createServer({
      root: ROOT_DIR,
      server: {
        middlewareMode: true,
        fs: {
          deny: ['.env', '.env.*', '**/data/**', '**/server.ts', '**/server.js', '**/scripts/**', '**/bun.lock'],
        },
        ...(hmrDisabled ? { hmr: false, ws: false } : { ws: { server: httpServer } }),
      },
      appType: 'custom',
    });
    if (hmrDisabled) {
      app.get('/@vite/client', async (_req: Request, res: Response, next: NextFunction) => {
        try {
          const transformed = await viteServer?.transformRequest('/@vite/client');
          if (!transformed) {
            next();
            return;
          }
          const patched = transformed.code
            .replaceAll('await wsTransport.connect(handlers);', 'return;')
            .replaceAll('await wsTransport.disconnect();', 'return;')
            .replaceAll('wsTransport.send(data);', 'return;');
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.send(patched);
        } catch (err) {
          next(err);
        }
      });
    }
    app.use(viteServer.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '30d',
        setHeaders(res, filePath) {
          const base = path.basename(filePath);
          if (base === 'sw.js' || base === 'registerSW.js' || base === 'manifest.webmanifest') {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (/-[A-Za-z0-9_-]{6,}\.(js|css|woff2?)$/i.test(base)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
          if (base === 'sw.js') {
            res.setHeader('Service-Worker-Allowed', '/');
          }
          if (base === 'manifest.webmanifest') {
            res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
          }
        },
      })
    );
  }

  // SPA HTML Catch-All with 0ms Inline Bootstrap Hydration
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    if (
      req.path.startsWith('/api/') ||
      req.path.startsWith('/assets/') ||
      req.path.startsWith('/src/assets/') ||
      req.path.startsWith('/static/') ||
      req.path.startsWith('/media/') ||
      req.path.startsWith('/images/') ||
      req.path.startsWith('/.well-known/') ||
      req.path === '/sw.js' ||
      req.path === '/dev-sw.js' ||
      req.path === '/registerSW.js' ||
      req.path === '/manifest.webmanifest' ||
      req.path.startsWith('/workbox-') ||
      /\.(js|css|map|png|jpg|jpeg|webp|gif|svg|ico|woff|woff2|ttf|eot|json|webmanifest|txt|xml)$/i.test(req.path)
    ) {
      next();
      return;
    }
    try {
      const [sortedProjects, { banners, siteSettings }] = await Promise.all([listProjects(), getSiteConfig()]);
      const origin = resolveRequestOrigin(req);
      const seo = getRouteSeo({
        pathname: req.path,
        origin,
        projects: sortedProjects,
        siteSettings,
        banners,
      });
      const supabasePreconnect = SUPABASE_URL
        ? `\n    <link rel="preconnect" href="${SUPABASE_URL.replace(/"/g, '&quot;')}" crossorigin />`
        : '';
      let heroPreloadHref = seo.ogImage || '';
      if (heroPreloadHref && heroPreloadHref.startsWith(origin)) {
        heroPreloadHref = heroPreloadHref.slice(origin.length) || '/';
      }
      const heroPreload = heroPreloadHref
        ? `\n    <link rel="preload" as="image" href="${heroPreloadHref.replace(/"/g, '&quot;')}" fetchpriority="high" />`
        : '';
      const seoHeadHtml = `${renderSeoHeadHtml(seo)}${supabasePreconnect}${heroPreload}`;

      const bootstrapPayload = JSON.stringify({
        projects: sortedProjects,
        banners,
        siteSettings,
      }).replace(/</g, '\\u003c');
      const bootstrapScript = `<script>window.__BRINO_BOOTSTRAP__=${bootstrapPayload};</script>`;

      let template: string;
      if (IS_PROD) {
        if (!prodTemplateCache) {
          prodTemplateCache = fs.readFileSync(path.join(ROOT_DIR, 'dist', 'index.html'), 'utf-8');
        }
        template = prodTemplateCache;
      } else {
        template = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');
        if (viteServer) {
          template = await viteServer.transformIndexHtml(req.originalUrl, template);
        }
      }
      const ssrBodyHtml = renderSsrBodyFallback({
        seo,
        pathname: req.path,
        projects: sortedProjects,
        siteSettings,
      });
      const html = template
        .replace('<!--__BRINO_SEO_HEAD__-->', seoHeadHtml)
        .replace('<!--__BRINO_BOOTSTRAP__-->', bootstrapScript)
        .replace('<!--__BRINO_SSR_BODY__-->', ssrBodyHtml);
      res.setHeader('X-Brino-App', '1');
      res.setHeader('Link', `<${seo.canonicalUrl}>; rel="canonical"`);
      if (seo.robots.includes('noindex')) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      }
      sendCompressedPayload(req, res, 200, 'text/html; charset=utf-8', html, 'no-cache');
    } catch (err) {
      if (viteServer && err instanceof Error) {
        viteServer.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  if (IS_PROD) {
    const distTemplatePath = path.join(ROOT_DIR, 'dist', 'index.html');
    if (fs.existsSync(distTemplatePath)) {
      prodTemplateCache = fs.readFileSync(distTemplatePath, 'utf-8');
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Brinotech React + Express server listening on http://0.0.0.0:${PORT}`);
    void ensureSupabaseSeeded()
      .then(async () => {
        if (supabase) {
          const { data: renamed } = await supabase
            .from('projects')
            .update({ name: 'Kaldoren Private Legal RAG' })
            .eq('name', 'OmniSearch Private Legal RAG')
            .select('id');
          if (renamed && renamed.length > 0) {
            invalidateProjectsCache();
          }
        }
        await Promise.allSettled([fetchProjectsFromSupabase(), fetchSiteConfigFromSupabase()]);
      })
      .catch((err) => {
        console.warn('[Startup Warm] Non-fatal Supabase warm warning:', err);
      });

    const keepAliveTarget = [
      process.env.KEEPALIVE_URL,
      process.env.APP_URL,
      process.env.RENDER_EXTERNAL_URL,
    ]
      .map((v) => String(v || '').trim())
      .find((v) => isSafeExternalUrl(v));

    if (
      IS_PROD &&
      process.env.RENDER &&
      process.env.ENABLE_KEEPALIVE !== 'false' &&
      keepAliveTarget
    ) {
      const healthUrl = `${keepAliveTarget.replace(/\/+$/, '')}/api/health`;
      const timer = setInterval(() => {
        fetch(healthUrl, {
          headers: { 'User-Agent': 'Brinotech-KeepAlive/1.0' },
          signal: AbortSignal.timeout(5000),
        }).catch(() => {});
      }, 10 * 60 * 1000);
      timer.unref();
    }
  });
}

process.on('unhandledRejection', (reason) => {
  console.error('[Process Warning] Unhandled promise rejection:', reason);
});

startServer();
