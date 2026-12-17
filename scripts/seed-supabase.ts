import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'db.json');

const SUPABASE_URL = String(process.env.SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_ROLE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
  process.exit(1);
}

if (!fs.existsSync(DATA_FILE)) {
  console.error(`Seed file not found at ${DATA_FILE}`);
  process.exit(1);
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

async function runSeed(): Promise<void> {
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  const projects = Array.isArray(raw.projects) ? raw.projects : [];
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (projects.length > 0) {
    const rows = projects.map((p: Record<string, unknown>) => ({
      id: Number(p.id),
      name: String(p.name ?? ''),
      type: emptyToNull(p.type as string | null),
      client_country: emptyToNull(p.client_country as string | null),
      summary: String(p.summary ?? ''),
      project_thumbnail: emptyToNull(p.project_thumbnail as string | null),
      year: p.year !== undefined && p.year !== null ? Number(p.year) : null,
      technologies_used: emptyToNull(p.technologies_used as string | null),
      project_features: emptyToNull(p.project_features as string | null),
      project_screenshot_1: emptyToNull(p.project_screenshot_1 as string | null),
      project_screenshot_2: emptyToNull(p.project_screenshot_2 as string | null),
      project_screenshot_3: emptyToNull(p.project_screenshot_3 as string | null),
      project_screenshot_4: emptyToNull(p.project_screenshot_4 as string | null),
      project_screenshot_5: emptyToNull(p.project_screenshot_5 as string | null),
      project_screenshot_6: emptyToNull(p.project_screenshot_6 as string | null),
      project_screenshot_7: emptyToNull(p.project_screenshot_7 as string | null),
      project_screenshot_8: emptyToNull(p.project_screenshot_8 as string | null),
      project_screenshot_9: emptyToNull(p.project_screenshot_9 as string | null),
      project_reviewer_name: emptyToNull(p.project_reviewer_name as string | null),
      project_reviewer_occupation: emptyToNull(p.project_reviewer_occupation as string | null),
      project_reviewer_testimonial: emptyToNull(p.project_reviewer_testimonial as string | null),
      created_at: toIsoTimestamp(p.created_at as string | null),
    }));

    const { error } = await supabase.from('projects').upsert(rows, { onConflict: 'id' });
    if (error) {
      throw new Error(`Failed to upsert projects: ${error.message}`);
    }
    console.log(`Upserted ${rows.length} projects into Supabase.`);
  }

  if (raw.siteSettings || raw.banners) {
    const { error: settingsErr } = await supabase.from('site_settings').upsert(
      {
        id: 1,
        phone: raw.siteSettings?.phone || '+880 1787-706302',
        email: raw.siteSettings?.email || 'info@brinotech.net',
        address: raw.siteSettings?.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh',
        hours: raw.siteSettings?.hours || 'Mon–Fri · 48h Scoping SLA for All New Inquiries',
        facebook_url: raw.siteSettings?.facebookUrl || 'https://www.facebook.com/profile.php?id=61550863757847',
        linkedin_url: raw.siteSettings?.linkedinUrl || 'https://www.linkedin.com/company/brino-tech/',
        banners: raw.banners || {},
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id', ignoreDuplicates: true }
    );
    if (settingsErr) {
      throw new Error(`Failed to seed site_settings: ${settingsErr.message}`);
    }
  }
}

runSeed()
  .then(() => {
    console.log('Supabase seed completed successfully.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Supabase seed failed:', err);
    process.exit(1);
  });
