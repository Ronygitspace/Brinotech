import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  getRouteSeo,
  renderSeoHeadHtml,
} from './src/seo/seoConfig';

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

export interface Inquiry {
  id: number;
  topic: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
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

const DATA_CACHE_TTL_MS = 30_000;
let siteConfigCache: { value: { siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }; expiresAt: number } | null = null;
let projectsCache: { value: Project[]; expiresAt: number } | null = null;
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

function normalizeProjectRow(row: Record<string, unknown>): Project {
  const yearVal = row.year !== null && row.year !== undefined ? Number(row.year) : null;
  return {
    id: Number(row.id),
    name: String(row.name ?? ''),
    type: row.type ? String(row.type) : null,
    client_country: row.client_country ? String(row.client_country) : null,
    summary: String(row.summary ?? ''),
    project_thumbnail: row.project_thumbnail ? String(row.project_thumbnail) : null,
    year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
    technologies_used: row.technologies_used ? String(row.technologies_used) : null,
    project_features: row.project_features ? String(row.project_features) : null,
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

function normalizeInquiryRow(row: Record<string, unknown>): Inquiry {
  return {
    id: Number(row.id),
    topic: String(row.topic ?? ''),
    subject: String(row.subject ?? ''),
    name: String(row.name ?? ''),
    email: String(row.email ?? ''),
    message: String(row.message ?? ''),
    created_at: row.created_at ? String(row.created_at) : new Date().toISOString(),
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

async function getSiteConfig(): Promise<{ siteSettings: SiteSettings; banners: Record<BannerPageKey, string> }> {
  if (!supabase) {
    const db = readLocalDb();
    return { siteSettings: db.siteSettings, banners: db.banners };
  }

  if (siteConfigCache && siteConfigCache.expiresAt > Date.now()) {
    return siteConfigCache.value;
  }

  const { data, error } = await supabase
    .from('site_settings')
    .select('phone, email, address, hours, facebook_url, linkedin_url, banners')
    .eq('id', 1)
    .maybeSingle();

  if (error) {
    if (siteConfigCache?.value) {
      console.warn('[Supabase Fallback] Returning cached site settings:', error.message);
      return siteConfigCache.value;
    }
    console.warn('[Supabase Fallback] Falling back to local site settings:', error.message);
    const db = readLocalDb();
    const fallback = { siteSettings: db.siteSettings, banners: db.banners };
    siteConfigCache = { value: fallback, expiresAt: Date.now() + 10_000 };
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

async function listProjects(): Promise<Project[]> {
  if (!supabase) {
    return sortProjectsDesc(readLocalDb().projects);
  }

  if (projectsCache && projectsCache.expiresAt > Date.now()) {
    return projectsCache.value;
  }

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
      return projectsCache.value;
    }
    console.warn('[Supabase Fallback] Falling back to local projects:', error.message);
    const fallback = sortProjectsDesc(readLocalDb().projects);
    projectsCache = { value: fallback, expiresAt: Date.now() + 10_000 };
    return fallback;
  }
  const normalized = (data || []).map((row) => normalizeProjectRow(row as Record<string, unknown>));
  projectsCache = { value: normalized, expiresAt: Date.now() + DATA_CACHE_TTL_MS };
  return normalized;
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
    return readLocalDb().inquiries;
  }

  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch inquiries from Supabase: ${error.message}`);
  }
  return (data || []).map((row) => normalizeInquiryRow(row as Record<string, unknown>));
}

async function createInquiryRecord(payload: Omit<Inquiry, 'id' | 'created_at'>): Promise<Inquiry> {
  if (!supabase) {
    const db = readLocalDb();
    const nextId = db.inquiries.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const inquiry: Inquiry = {
      id: nextId,
      ...payload,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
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
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const expectedHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    return Boolean(expectedHost && originHost === expectedHost);
  } catch {
    return false;
  }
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
  const safeExt = ALLOWED_IMAGE_MIME_TO_EXT[mime] || '.jpg';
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
  app.set('trust proxy', 1);
  app.set('etag', 'strong');

  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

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
      const gz = zlib.gzipSync(raw, { level: 9 });
      const br = zlib.brotliCompressSync(raw, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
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

  app.post('/api/contact', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const topic = String(req.body?.topic ?? '').trim();
      const subject = String(req.body?.subject ?? '').trim();
      const name = String(req.body?.name ?? '').trim();
      const email = String(req.body?.email ?? '').trim();
      const message = String(req.body?.message ?? '').trim();

      if (!name || !email || !message) {
        res.status(400).json({ error: 'Name, email, and message are required.' });
        return;
      }

      const inquiry = await createInquiryRecord({ topic, subject, name, email, message });
      res.status(201).json({ success: true, message: 'Your message was sent successfully.', inquiry });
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
      if ((await getAdminAuthMode()) !== 'unclaimed') {
        res.status(409).json({ error: 'Admin passcode is already configured.' });
        return;
      }
      const password = String(req.body?.password ?? '');
      const confirm = String(req.body?.confirmPassword ?? '');
      if (password.length < 6) {
        res.status(400).json({ error: 'Please choose a passcode of at least 6 characters.' });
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
      const phone = String(req.body?.phone ?? current.phone).trim();
      const email = String(req.body?.email ?? current.email).trim();
      const address = String(req.body?.address ?? current.address).trim();
      const hours = String(req.body?.hours ?? current.hours).trim();
      const facebookUrl = String(req.body?.facebookUrl ?? current.facebookUrl).trim();
      const linkedinUrl = String(req.body?.linkedinUrl ?? current.linkedinUrl).trim();

      if (!phone || !email || !address) {
        res.status(400).json({ error: 'Phone number, email, and office address are required.' });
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

  app.get('/api/inquiries', requireAdminApi, async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json(await listInquiries());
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

  // Multer & API Error Handler
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      const isUploadOrValidationErr =
        err instanceof multer.MulterError ||
        /only .* allowed/i.test(err.message || '') ||
        /invalid/i.test(err.message || '');
      res.status(isUploadOrValidationErr ? 400 : 500).json({ error: err.message || 'Server error' });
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
      const heroPreload = seo.ogImage
        ? `\n    <link rel="preload" as="image" href="${seo.ogImage.replace(/"/g, '&quot;')}" fetchpriority="high" />`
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
      const html = template
        .replace('<!--__BRINO_SEO_HEAD__-->', seoHeadHtml)
        .replace('<!--__BRINO_BOOTSTRAP__-->', bootstrapScript);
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
      .then(() => Promise.allSettled([listProjects(), getSiteConfig()]))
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
