import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = fs.existsSync(path.join(__dirname, 'data')) ? __dirname : path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'db.json');
const BANNERS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'banners');
const THUMBS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'project_thumbnails');
const SHOTS_UPLOAD_DIR = path.join(ROOT_DIR, 'static', 'media', 'project_screenshots');
const OPT_CACHE_DIR = path.join(ROOT_DIR, '.opt-cache');
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

fs.mkdirSync(BANNERS_UPLOAD_DIR, { recursive: true });
fs.mkdirSync(THUMBS_UPLOAD_DIR, { recursive: true });
fs.mkdirSync(SHOTS_UPLOAD_DIR, { recursive: true });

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

function readDb(): DatabaseSchema {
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

function writeDb(data: DatabaseSchema): void {
  dbCache = data;
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function getSortedProjects(): Project[] {
  const db = readDb();
  return [...db.projects].sort((a, b) => {
    const da = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dbTime = b.created_at ? new Date(b.created_at).getTime() : 0;
    return dbTime - da;
  });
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

function getAdminAuthMode(): 'env' | 'claimed' | 'unclaimed' {
  if (String(process.env.ADMIN_PASSCODE || '').trim()) return 'env';
  const db = readDb();
  return db.adminAuth && db.adminAuth.hash ? 'claimed' : 'unclaimed';
}

function parseCookies(req: Request): Record<string, string> {
  const header = String(req.headers.cookie || '');
  const out: Record<string, string> = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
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

const bannerStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(BANNERS_UPLOAD_DIR, { recursive: true });
    cb(null, BANNERS_UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const page = String(req.params.page || 'banner').replace(/[^a-z0-9_-]/gi, '');
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `banner_${page}_${Date.now()}${safeExt}`);
  },
});

const uploadBanner = multer({
  storage: bannerStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for banners.'));
    }
  },
});

const projectMediaStorage = multer.diskStorage({
  destination: (_req, file, cb) => {
    const dir = file.fieldname === 'thumbnailFile' ? THUMBS_UPLOAD_DIR : SHOTS_UPLOAD_DIR;
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const base = path
      .basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .slice(0, 32) || 'asset';
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `${base}_${Date.now()}_${Math.floor(Math.random() * 1000)}${safeExt}`);
  },
});

const uploadProjectMedia = multer({
  storage: projectMediaStorage,
  limits: { fileSize: 10 * 1024 * 1024, files: 8 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for portfolio assets.'));
    }
  },
});

const handleProjectFiles = uploadProjectMedia.fields([
  { name: 'thumbnailFile', maxCount: 1 },
  { name: 'screenshotFiles', maxCount: 6 },
]);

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
  ['/static/', path.join(ROOT_DIR, 'static')],
  ['/media/', path.join(ROOT_DIR, 'static', 'media')],
  ['/images/', path.join(ROOT_DIR, 'static', 'images')],
  ['/src/assets/', path.join(ROOT_DIR, 'src', 'assets')],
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
        const rel = decodeURIComponent(reqPath.slice(prefix.length));
        const candidate = path.resolve(dirRoot, rel);
        if (candidate.startsWith(dirRoot)) {
          diskFile = candidate;
        }
        break;
      }
    }
    if (!diskFile) {
      next();
      return;
    }

    const ext = path.extname(diskFile).toLowerCase();

    if ((ext === '.jpg' || ext === '.jpeg' || ext === '.png') && String(req.headers.accept || '').includes('image/webp')) {
      const relFromRoot = path.relative(ROOT_DIR, diskFile);
      const webpPath = path.join(OPT_CACHE_DIR, relFromRoot + '.webp');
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
    res.setHeader('Cache-Control', req.query.v ? 'public, max-age=31536000, immutable' : 'public, max-age=604800');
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

  // Public Bootstrap & Content REST APIs
  app.get('/api/bootstrap', (_req: Request, res: Response) => {
    const db = readDb();
    res.json({
      projects: getSortedProjects(),
      banners: db.banners,
      siteSettings: db.siteSettings,
    });
  });

  app.get('/api/banners', (_req: Request, res: Response) => {
    res.json(readDb().banners);
  });

  app.get('/api/settings', (_req: Request, res: Response) => {
    res.json(readDb().siteSettings);
  });

  app.get('/api/projects', (_req: Request, res: Response) => {
    res.json(getSortedProjects());
  });

  app.get('/api/projects/:pk', (req: Request, res: Response) => {
    const pk = Number(req.params.pk);
    const project = readDb().projects.find((p) => p.id === pk);
    if (!project) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json(project);
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const topic = String(req.body?.topic ?? '').trim();
    const subject = String(req.body?.subject ?? '').trim();
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const message = String(req.body?.message ?? '').trim();

    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required.' });
      return;
    }

    const db = readDb();
    const nextId = db.inquiries.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const inquiry: Inquiry = {
      id: nextId,
      topic,
      subject,
      name,
      email,
      message,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    db.inquiries.unshift(inquiry);
    writeDb(db);
    res.status(201).json({ success: true, message: 'Your message was sent successfully.', inquiry });
  });

  // Admin Auth APIs
  app.get('/api/admin/session', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      isAuthenticated: isValidAdminSession(req),
      authMode: getAdminAuthMode(),
    });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    if (getAdminAuthMode() !== 'unclaimed') {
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
    const db = readDb();
    db.adminAuth = hashPasswordScrypt(password);
    writeDb(db);
    setAdminSessionCookie(req, res);
    res.json({ success: true, isAuthenticated: true, authMode: 'claimed' });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    const password = String(req.body?.password ?? '');
    const mode = getAdminAuthMode();
    if (mode === 'unclaimed') {
      res.status(400).json({ error: 'Admin passcode not set yet.' });
      return;
    }
    let valid = false;
    if (mode === 'env') {
      valid = verifyEnvPasscode(password);
    } else {
      const db = readDb();
      if (db.adminAuth) {
        valid = verifyPasswordScrypt(password, db.adminAuth);
      }
    }
    if (!valid) {
      res.status(401).json({ error: 'Incorrect admin passcode.' });
      return;
    }
    setAdminSessionCookie(req, res);
    res.json({ success: true, isAuthenticated: true, authMode: mode });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    clearAdminSessionCookie(req, res);
    res.json({ success: true, isAuthenticated: false });
  });

  // Protected Admin CRUD APIs
  app.put('/api/settings', requireAdminApi, (req: Request, res: Response) => {
    const db = readDb();
    const phone = String(req.body?.phone ?? db.siteSettings.phone).trim();
    const email = String(req.body?.email ?? db.siteSettings.email).trim();
    const address = String(req.body?.address ?? db.siteSettings.address).trim();
    const hours = String(req.body?.hours ?? db.siteSettings.hours).trim();
    const facebookUrl = String(req.body?.facebookUrl ?? db.siteSettings.facebookUrl).trim();
    const linkedinUrl = String(req.body?.linkedinUrl ?? db.siteSettings.linkedinUrl).trim();

    if (!phone || !email || !address) {
      res.status(400).json({ error: 'Phone number, email, and office address are required.' });
      return;
    }
    db.siteSettings = {
      phone,
      email,
      address,
      hours: hours || db.siteSettings.hours,
      facebookUrl: isSafeExternalUrl(facebookUrl) ? facebookUrl : db.siteSettings.facebookUrl,
      linkedinUrl: isSafeExternalUrl(linkedinUrl) ? linkedinUrl : db.siteSettings.linkedinUrl,
    };
    writeDb(db);
    res.json({ success: true, siteSettings: db.siteSettings });
  });

  app.post('/api/admin/banners/:page', requireAdminApi, uploadBanner.single('bannerFile'), (req: Request, res: Response) => {
    const page = String(req.params.page) as BannerPageKey;
    if (!VALID_BANNER_KEYS.includes(page)) {
      res.status(400).json({ error: 'Invalid banner page key' });
      return;
    }
    const db = readDb();
    if (req.file) {
      db.banners[page] = `/media/banners/${req.file.filename}`;
      writeDb(db);
    } else if (typeof req.body?.bannerUrl === 'string' && req.body.bannerUrl.trim()) {
      const url = req.body.bannerUrl.trim();
      if (!isSafeHttpOrRelativeUrl(url)) {
        res.status(400).json({ error: 'Invalid banner URL. Use /path or https:// URL.' });
        return;
      }
      db.banners[page] = url;
      writeDb(db);
    } else {
      res.status(400).json({ error: 'Provide an image file or valid image URL.' });
      return;
    }
    res.json({ success: true, banners: db.banners });
  });

  app.post('/api/admin/banners/:page/reset', requireAdminApi, (req: Request, res: Response) => {
    const page = String(req.params.page) as BannerPageKey;
    if (!VALID_BANNER_KEYS.includes(page)) {
      res.status(400).json({ error: 'Invalid banner page key' });
      return;
    }
    const db = readDb();
    db.banners[page] = DEFAULT_BANNERS[page];
    writeDb(db);
    res.json({ success: true, banners: db.banners });
  });

  app.post('/api/admin/projects', requireAdminApi, handleProjectFiles, (req: Request, res: Response) => {
    const name = String(req.body?.name ?? '').trim();
    const summary = String(req.body?.summary ?? '').trim();
    if (!name || !summary) {
      res.status(400).json({ error: 'Project name and summary are required.' });
      return;
    }

    const db = readDb();
    const nextId = db.projects.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const yearVal = req.body?.year ? Number(req.body.year) : null;

    const filesMap = (req.files || {}) as Record<string, Express.Multer.File[]>;
    const thumbFile = filesMap.thumbnailFile?.[0];
    const shotFiles = filesMap.screenshotFiles || [];

    const manualThumb = String(req.body?.project_thumbnail ?? '').trim();
    const resolvedThumb = thumbFile
      ? `project_thumbnails/${thumbFile.filename}`
      : isSafeHttpOrRelativeUrl(manualThumb)
        ? manualThumb
        : null;

    const shotPaths = shotFiles.map((f) => `project_screenshots/${f.filename}`);

    const newProject: Project = {
      id: nextId,
      name,
      type: String(req.body?.type ?? '').trim() || null,
      client_country: String(req.body?.client_country ?? '').trim() || null,
      summary,
      project_thumbnail: resolvedThumb,
      year: Number.isFinite(yearVal) && yearVal ? yearVal : null,
      technologies_used: String(req.body?.technologies_used ?? '').trim() || null,
      project_features: String(req.body?.project_features ?? '').trim() || null,
      project_screenshot_1: shotPaths[0] || null,
      project_screenshot_2: shotPaths[1] || null,
      project_screenshot_3: shotPaths[2] || null,
      project_screenshot_4: shotPaths[3] || null,
      project_screenshot_5: shotPaths[4] || null,
      project_screenshot_6: shotPaths[5] || null,
      project_screenshot_7: null,
      project_screenshot_8: null,
      project_screenshot_9: null,
      project_reviewer_name: String(req.body?.project_reviewer_name ?? '').trim() || null,
      project_reviewer_occupation: String(req.body?.project_reviewer_occupation ?? '').trim() || null,
      project_reviewer_testimonial: String(req.body?.project_reviewer_testimonial ?? '').trim() || null,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    db.projects.unshift(newProject);
    writeDb(db);
    res.status(201).json({ success: true, project: newProject, projects: getSortedProjects() });
  });

  app.put('/api/admin/projects/:pk', requireAdminApi, handleProjectFiles, (req: Request, res: Response) => {
    const pk = Number(req.params.pk);
    const db = readDb();
    const project = db.projects.find((p) => p.id === pk);
    if (!project) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }

    const filesMap = (req.files || {}) as Record<string, Express.Multer.File[]>;
    const thumbFile = filesMap.thumbnailFile?.[0];
    const shotFiles = filesMap.screenshotFiles || [];

    const manualThumb = String(req.body?.project_thumbnail ?? '').trim();
    if (thumbFile) {
      project.project_thumbnail = `project_thumbnails/${thumbFile.filename}`;
    } else if (manualThumb && isSafeHttpOrRelativeUrl(manualThumb)) {
      project.project_thumbnail = manualThumb;
    }

    const yearVal = req.body?.year ? Number(req.body.year) : null;
    project.name = String(req.body?.name ?? '').trim() || project.name;
    project.client_country = String(req.body?.client_country ?? '').trim() || null;
    project.type = String(req.body?.type ?? '').trim() || null;
    project.year = Number.isFinite(yearVal) && yearVal ? yearVal : null;
    project.summary = String(req.body?.summary ?? '').trim() || project.summary;
    project.technologies_used = String(req.body?.technologies_used ?? '').trim() || null;
    project.project_features = String(req.body?.project_features ?? '').trim() || null;
    project.project_reviewer_name = String(req.body?.project_reviewer_name ?? '').trim() || null;
    project.project_reviewer_occupation = String(req.body?.project_reviewer_occupation ?? '').trim() || null;
    project.project_reviewer_testimonial = String(req.body?.project_reviewer_testimonial ?? '').trim() || null;

    if (shotFiles.length > 0) {
      const newShots = shotFiles.map((f) => `project_screenshots/${f.filename}`);
      project.project_screenshot_1 = newShots[0] || null;
      project.project_screenshot_2 = newShots[1] || null;
      project.project_screenshot_3 = newShots[2] || null;
      project.project_screenshot_4 = newShots[3] || null;
      project.project_screenshot_5 = newShots[4] || null;
      project.project_screenshot_6 = newShots[5] || null;
    }

    writeDb(db);
    res.json({ success: true, project, projects: getSortedProjects() });
  });

  app.post('/api/projects', requireAdminApi, (req: Request, res: Response) => {
    const name = String(req.body?.name ?? '').trim();
    const summary = String(req.body?.summary ?? '').trim();
    if (!name || !summary) {
      res.status(400).json({ error: 'name and summary are required' });
      return;
    }
    const db = readDb();
    const nextId = db.projects.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const thumb = req.body?.project_thumbnail ? String(req.body.project_thumbnail).trim() : '';
    const newProject: Project = {
      id: nextId,
      name,
      type: req.body?.type ?? null,
      client_country: req.body?.client_country ?? null,
      summary,
      project_thumbnail: isSafeHttpOrRelativeUrl(thumb) ? thumb : null,
      year: req.body?.year ? Number(req.body.year) : null,
      technologies_used: req.body?.technologies_used ?? null,
      project_features: req.body?.project_features ?? null,
      project_screenshot_1: null,
      project_screenshot_2: null,
      project_screenshot_3: null,
      project_screenshot_4: null,
      project_screenshot_5: null,
      project_screenshot_6: null,
      project_screenshot_7: null,
      project_screenshot_8: null,
      project_screenshot_9: null,
      project_reviewer_name: req.body?.project_reviewer_name ?? null,
      project_reviewer_occupation: req.body?.project_reviewer_occupation ?? null,
      project_reviewer_testimonial: req.body?.project_reviewer_testimonial ?? null,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    db.projects.unshift(newProject);
    writeDb(db);
    res.status(201).json(newProject);
  });

  app.delete('/api/projects/:pk', requireAdminApi, (req: Request, res: Response) => {
    const pk = Number(req.params.pk);
    const db = readDb();
    const before = db.projects.length;
    db.projects = db.projects.filter((p) => p.id !== pk);
    if (db.projects.length === before) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    writeDb(db);
    res.json({ deleted: pk, projects: getSortedProjects() });
  });

  app.get('/api/inquiries', requireAdminApi, (_req: Request, res: Response) => {
    res.json(readDb().inquiries);
  });

  app.delete('/api/inquiries/:pk', requireAdminApi, (req: Request, res: Response) => {
    const pk = Number(req.params.pk);
    const db = readDb();
    const before = db.inquiries.length;
    db.inquiries = db.inquiries.filter((inq) => inq.id !== pk);
    if (db.inquiries.length === before) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    writeDb(db);
    res.json({ deleted: pk, inquiries: db.inquiries });
  });

  // Multer & API Error Handler
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      res.status(400).json({ error: err.message || 'Bad request' });
      return;
    }
    next(err);
  });

  // Mount Vite Dev Middleware or Production Static Bundle
  let viteServer: import('vite').ViteDevServer | null = null;
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    viteServer = await createServer({
      root: ROOT_DIR,
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(viteServer.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir, { index: false, maxAge: '30d' }));
  }

  // SPA HTML Catch-All with 0ms Inline Bootstrap Hydration
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    if (
      req.path.startsWith('/api/') ||
      req.path.startsWith('/static/') ||
      req.path.startsWith('/media/') ||
      req.path.startsWith('/images/')
    ) {
      next();
      return;
    }
    try {
      const db = readDb();
      const bootstrapPayload = JSON.stringify({
        projects: getSortedProjects(),
        banners: db.banners,
        siteSettings: db.siteSettings,
      }).replace(/</g, '\\u003c');
      const bootstrapScript = `<script>window.__BRINO_BOOTSTRAP__=${bootstrapPayload};</script>`;

      const htmlPath = IS_PROD
        ? path.join(ROOT_DIR, 'dist', 'index.html')
        : path.join(ROOT_DIR, 'index.html');
      let template = fs.readFileSync(htmlPath, 'utf-8');
      if (viteServer) {
        template = await viteServer.transformIndexHtml(req.originalUrl, template);
      }
      const html = template.replace('<!--__BRINO_BOOTSTRAP__-->', bootstrapScript);
      res.status(200).set({ 'Content-Type': 'text/html', 'Cache-Control': 'no-cache' }).end(html);
    } catch (err) {
      if (viteServer && err instanceof Error) {
        viteServer.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brinotech React + Express server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
