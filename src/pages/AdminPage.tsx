import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  Briefcase,
  Check,
  Download,
  Globe,
  Image as ImageIcon,
  LogOut,
  Mail,
  MapPin,
  MousePointerClick,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { AnalyticsSummary, BannerPageKey, Inquiry, InquiryStatus, Project } from '../types';
import { resolveMediaUrl } from '../types';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, SmartImage } from '../components/ui/MotionPrimitives';

type AdminTab = 'analytics' | 'projects' | 'banners' | 'settings' | 'inquiries';

const BANNER_META: Array<{ key: BannerPageKey; label: string; route: string }> = [
  { key: 'home', label: 'Home Hero Banner', route: '/' },
  { key: 'about', label: 'About Us Banner', route: '/about' },
  { key: 'services', label: 'Services Banner', route: '/services' },
  { key: 'portfolio', label: 'Portfolio & Case Studies', route: '/portfolio' },
  { key: 'contact', label: 'Contact Page Banner', route: '/contact' },
  { key: 'careers', label: 'Careers Page Banner', route: '/careers' },
  { key: 'legal', label: 'Terms, Privacy & Admin', route: '/terms-and-conditions' },
];

const LEAD_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string; badgeClass: string }> = [
  { value: 'new', label: 'New', badgeClass: 'bg-amber-50 text-amber-900 border-amber-300' },
  { value: 'contacted', label: 'Contacted', badgeClass: 'bg-sky-50 text-sky-900 border-sky-300' },
  { value: 'qualified', label: 'Qualified', badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-300' },
  { value: 'won', label: 'Won', badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-300' },
  { value: 'archived', label: 'Archived', badgeClass: 'bg-slate-100 text-slate-700 border-slate-300' },
];

function csvCell(raw: unknown): string {
  const str = String(raw ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const safe = /^[=+\-@\t]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminPage() {
  const { projects, setProjects, banners, setBanners, siteSettings, setSiteSettings, navigate } = useSite();

  const [sessionLoading, setSessionLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'env' | 'claimed' | 'unclaimed'>('unclaimed');
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [inquiryFilter, setInquiryFilter] = useState<'all' | InquiryStatus>('all');
  const [inquirySearch, setInquirySearch] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [savingInquiryId, setSavingInquiryId] = useState<number | null>(null);
  const [savedInquiryId, setSavedInquiryId] = useState<number | null>(null);

  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Auth form fields
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Add Project fields
  const [addName, setAddName] = useState('');
  const [addCountry, setAddCountry] = useState('');
  const [addType, setAddType] = useState('');
  const [addYear, setAddYear] = useState('2026');
  const [addSummary, setAddSummary] = useState('');
  const [addTech, setAddTech] = useState('');
  const [addFeatures, setAddFeatures] = useState('');
  const [addThumbUrl, setAddThumbUrl] = useState('');
  const [addThumbFile, setAddThumbFile] = useState<File | null>(null);
  const [addShotFiles, setAddShotFiles] = useState<FileList | null>(null);
  const [addRevName, setAddRevName] = useState('');
  const [addRevRole, setAddRevRole] = useState('');
  const [addRevQuote, setAddRevQuote] = useState('');
  const [addingProj, setAddingProj] = useState(false);

  // Search & Edit Modal
  const [searchQuery, setSearchQuery] = useState('');
  const [armedDeleteId, setArmedDeleteId] = useState<string | null>(null);
  const [editingProj, setEditingProj] = useState<Project | null>(null);
  const [editThumbFile, setEditThumbFile] = useState<File | null>(null);
  const [editShotFiles, setEditShotFiles] = useState<FileList | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Banners URL & live preview state
  const [bannerUrlInputs, setBannerUrlInputs] = useState<Record<BannerPageKey, string>>(banners);
  const [bannerPreviews, setBannerPreviews] = useState<Partial<Record<BannerPageKey, string>>>({});
  const [bannerBusyKey, setBannerBusyKey] = useState<BannerPageKey | null>(null);

  // Settings form state
  const [setPhone, setSetPhone] = useState(siteSettings.phone);
  const [setEmail, setSetEmail] = useState(siteSettings.email);
  const [setAddress, setSetAddress] = useState(siteSettings.address);
  const [setHours, setSetHours] = useState(siteSettings.hours);
  const [setFb, setSetFb] = useState(siteSettings.facebookUrl);
  const [setLi, setSetLi] = useState(siteSettings.linkedinUrl);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setBannerUrlInputs(banners);
  }, [banners]);

  useEffect(() => {
    setSetPhone(siteSettings.phone);
    setSetEmail(siteSettings.email);
    setSetAddress(siteSettings.address);
    setSetHours(siteSettings.hours);
    setSetFb(siteSettings.facebookUrl);
    setSetLi(siteSettings.linkedinUrl);
  }, [siteSettings]);

  async function loadAnalytics() {
    setAnalyticsLoading(true);
    try {
      const res = await fetch('/api/admin/analytics', { credentials: 'same-origin' });
      if (res.ok) {
        const data = (await res.json()) as AnalyticsSummary;
        setAnalytics(data);
      }
    } catch {
      // ignore
    } finally {
      setAnalyticsLoading(false);
    }
  }

  async function loadInquiries() {
    try {
      const res = await fetch('/api/inquiries', { credentials: 'same-origin' });
      if (res.ok) {
        const list = (await res.json()) as Inquiry[];
        const safeList = Array.isArray(list) ? list : [];
        setInquiries(safeList);
        const drafts: Record<number, string> = {};
        safeList.forEach((inq) => {
          drafts[inq.id] = inq.notes || '';
        });
        setNoteDrafts(drafts);
      }
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    let active = true;
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((d: { isAuthenticated: boolean; authMode: 'env' | 'claimed' | 'unclaimed' }) => {
        if (!active) return;
        setIsAuthenticated(Boolean(d.isAuthenticated));
        setAuthMode(d.authMode || 'unclaimed');
        if (d.isAuthenticated) {
          loadInquiries();
          loadAnalytics();
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setSessionLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) =>
      `${p.name} ${p.type || ''} ${p.client_country || ''} ${p.technologies_used || ''}`
        .toLowerCase()
        .includes(q)
    );
  }, [projects, searchQuery]);

  const inquiryStatusCounts = useMemo(() => {
    const counts: Record<'all' | InquiryStatus, number> = {
      all: inquiries.length,
      new: 0,
      contacted: 0,
      qualified: 0,
      won: 0,
      archived: 0,
    };
    inquiries.forEach((inq) => {
      const st = (inq.status || 'new') as InquiryStatus;
      if (st in counts) counts[st] += 1;
      else counts.new += 1;
    });
    return counts;
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const st = (inq.status || 'new') as InquiryStatus;
      if (inquiryFilter !== 'all' && st !== inquiryFilter) return false;
      if (!q) return true;
      return `${inq.name} ${inq.email} ${inq.topic || ''} ${inq.subject || ''} ${inq.message || ''} ${inq.notes || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  async function handleClaimSetup(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    if (passwordInput.length < 6) {
      setNotice({ type: 'error', text: 'Please choose a passcode of at least 6 characters.' });
      return;
    }
    if (passwordInput !== confirmInput) {
      setNotice({ type: 'error', text: 'Passcodes do not match.' });
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password: passwordInput, confirmPassword: confirmInput }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Setup failed');
      setIsAuthenticated(true);
      setAuthMode('claimed');
      setPasswordInput('');
      setConfirmInput('');
      setNotice({ type: 'success', text: 'Admin access claimed and signed in.' });
      loadInquiries();
      loadAnalytics();
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Setup failed' });
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Incorrect passcode.');
      setIsAuthenticated(true);
      setPasswordInput('');
      loadInquiries();
      loadAnalytics();
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Sign-in failed' });
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    setIsAuthenticated(false);
    setInquiries([]);
    setAnalytics(null);
    setNotice({ type: 'success', text: 'Signed out of Admin Portal.' });
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    if (!addName.trim() || !addSummary.trim()) {
      setNotice({ type: 'error', text: 'Project name and summary are required.' });
      return;
    }
    setAddingProj(true);
    setNotice(null);
    try {
      const fd = new FormData();
      fd.append('name', addName.trim());
      fd.append('client_country', addCountry.trim());
      fd.append('type', addType.trim());
      fd.append('year', addYear.trim());
      fd.append('summary', addSummary.trim());
      fd.append('technologies_used', addTech.trim());
      fd.append('project_features', addFeatures.trim());
      fd.append('project_thumbnail', addThumbUrl.trim());
      fd.append('project_reviewer_name', addRevName.trim());
      fd.append('project_reviewer_occupation', addRevRole.trim());
      fd.append('project_reviewer_testimonial', addRevQuote.trim());
      if (addThumbFile) fd.append('thumbnailFile', addThumbFile);
      if (addShotFiles) {
        Array.from(addShotFiles).slice(0, 6).forEach((f) => fd.append('screenshotFiles', f));
      }

      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        credentials: 'same-origin',
        body: fd,
      });
      const data = (await res.json()) as { error?: string; project?: Project; projects?: Project[] };
      if (!res.ok) throw new Error(data.error || 'Failed to add project');
      if (Array.isArray(data.projects)) setProjects(data.projects);

      setAddName('');
      setAddCountry('');
      setAddType('');
      setAddSummary('');
      setAddTech('');
      setAddFeatures('');
      setAddThumbUrl('');
      setAddThumbFile(null);
      setAddShotFiles(null);
      setAddRevName('');
      setAddRevRole('');
      setAddRevQuote('');
      setNotice({ type: 'success', text: `Published "${data.project?.name || 'Project'}" to portfolio.` });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to publish project.' });
    } finally {
      setAddingProj(false);
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProj) return;
    setSavingEdit(true);
    setNotice(null);
    try {
      const fd = new FormData();
      fd.append('name', editingProj.name);
      fd.append('client_country', editingProj.client_country || '');
      fd.append('type', editingProj.type || '');
      fd.append('year', editingProj.year ? String(editingProj.year) : '');
      fd.append('summary', editingProj.summary);
      fd.append('technologies_used', editingProj.technologies_used || '');
      fd.append('project_features', editingProj.project_features || '');
      fd.append('project_thumbnail', editingProj.project_thumbnail || '');
      fd.append('project_reviewer_name', editingProj.project_reviewer_name || '');
      fd.append('project_reviewer_occupation', editingProj.project_reviewer_occupation || '');
      fd.append('project_reviewer_testimonial', editingProj.project_reviewer_testimonial || '');
      if (editThumbFile) fd.append('thumbnailFile', editThumbFile);
      if (editShotFiles) {
        Array.from(editShotFiles).slice(0, 6).forEach((f) => fd.append('screenshotFiles', f));
      }

      const res = await fetch(`/api/admin/projects/${editingProj.id}`, {
        method: 'PUT',
        credentials: 'same-origin',
        body: fd,
      });
      const data = (await res.json()) as { error?: string; projects?: Project[] };
      if (!res.ok) throw new Error(data.error || 'Update failed');
      if (Array.isArray(data.projects)) setProjects(data.projects);
      setNotice({ type: 'success', text: `Updated "${editingProj.name}" successfully.` });
      setEditingProj(null);
      setEditThumbFile(null);
      setEditShotFiles(null);
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to update project.' });
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDeleteProject(proj: Project) {
    const key = `proj-${proj.id}`;
    if (armedDeleteId !== key) {
      setArmedDeleteId(key);
      window.setTimeout(() => setArmedDeleteId((curr) => (curr === key ? null : curr)), 3500);
      return;
    }
    setArmedDeleteId(null);
    try {
      const res = await fetch(`/api/projects/${proj.id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = (await res.json()) as { projects?: Project[]; error?: string };
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      if (Array.isArray(data.projects)) setProjects(data.projects);
      setNotice({ type: 'success', text: `Removed "${proj.name}" from portfolio.` });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to delete project.' });
    }
  }

  function clearBannerPreview(key: BannerPageKey) {
    setBannerPreviews((prev) => {
      const oldUrl = prev[key];
      if (oldUrl && oldUrl.startsWith('blob:')) URL.revokeObjectURL(oldUrl);
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleBannerFilePick(key: BannerPageKey, file: File | null) {
    setBannerPreviews((prev) => {
      const oldUrl = prev[key];
      if (oldUrl && oldUrl.startsWith('blob:')) URL.revokeObjectURL(oldUrl);
      const next = { ...prev };
      if (file) {
        next[key] = URL.createObjectURL(file);
      } else {
        delete next[key];
      }
      return next;
    });
  }

  async function handleResetAnalytics() {
    const key = 'analytics-reset';
    if (armedDeleteId !== key) {
      setArmedDeleteId(key);
      window.setTimeout(() => setArmedDeleteId((curr) => (curr === key ? null : curr)), 3500);
      return;
    }
    setArmedDeleteId(null);
    setAnalyticsLoading(true);
    try {
      const res = await fetch('/api/admin/analytics/reset', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (res.ok) {
        setAnalytics((await res.json()) as AnalyticsSummary);
        setNotice({ type: 'success', text: 'Analytics counters reset.' });
      }
    } catch {
      setNotice({ type: 'error', text: 'Could not reset analytics right now.' });
    } finally {
      setAnalyticsLoading(false);
    }
  }

  async function handleBannerSubmit(key: BannerPageKey, fileInput: HTMLInputElement | null) {
    setBannerBusyKey(key);
    setNotice(null);
    try {
      const fd = new FormData();
      const file = fileInput?.files?.[0];
      if (file) {
        fd.append('bannerFile', file);
      } else {
        fd.append('bannerUrl', (bannerUrlInputs[key] || '').trim());
      }
      const res = await fetch(`/api/admin/banners/${key}`, {
        method: 'POST',
        credentials: 'same-origin',
        body: fd,
      });
      const data = (await res.json()) as { banners?: typeof banners; error?: string };
      if (!res.ok) throw new Error(data.error || 'Banner update failed');
      if (data.banners) setBanners(data.banners);
      if (fileInput) fileInput.value = '';
      clearBannerPreview(key);
      setNotice({ type: 'success', text: `Banner for "${key}" updated live.` });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to update banner.' });
    } finally {
      setBannerBusyKey(null);
    }
  }

  async function handleBannerReset(key: BannerPageKey) {
    setBannerBusyKey(key);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/banners/${key}/reset`, {
        method: 'POST',
        credentials: 'same-origin',
      });
      const data = (await res.json()) as { banners?: typeof banners; error?: string };
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      if (data.banners) setBanners(data.banners);
      clearBannerPreview(key);
      setNotice({ type: 'success', text: `Banner for "${key}" restored to default.` });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Reset failed.' });
    } finally {
      setBannerBusyKey(null);
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    setNotice(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          phone: setPhone.trim(),
          email: setEmail.trim(),
          address: setAddress.trim(),
          hours: setHours.trim(),
          facebookUrl: setFb.trim(),
          linkedinUrl: setLi.trim(),
        }),
      });
      const data = (await res.json()) as { siteSettings?: typeof siteSettings; error?: string };
      if (!res.ok) throw new Error(data.error || 'Save failed');
      if (data.siteSettings) setSiteSettings(data.siteSettings);
      setNotice({
        type: 'success',
        text: 'Contact phone, email, and office address updated across Footer & Contact page.',
      });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleUpdateInquiry(id: number, patch: { status?: InquiryStatus; notes?: string }) {
    setSavingInquiryId(id);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { inquiries?: Inquiry[]; inquiry?: Inquiry; error?: string };
      if (!res.ok) throw new Error(data.error || 'Update failed');
      if (Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
        if (patch.notes !== undefined) {
          setNoteDrafts((prev) => ({ ...prev, [id]: patch.notes || '' }));
        }
      }
      setSavedInquiryId(id);
      window.setTimeout(() => setSavedInquiryId((curr) => (curr === id ? null : curr)), 2000);
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to update lead.' });
    } finally {
      setSavingInquiryId(null);
    }
  }

  function handleExportInquiriesCsv() {
    const rows = filteredInquiries;
    if (rows.length === 0) {
      setNotice({ type: 'error', text: 'No inquiries available to export.' });
      return;
    }
    const headers = ['ID', 'Date', 'Status', 'Track', 'Name', 'Email', 'Subject', 'Message', 'Internal Notes', 'Updated At'];
    const csvLines = [
      headers.map(csvCell).join(','),
      ...rows.map((inq) =>
        [
          inq.id,
          inq.created_at,
          inq.status || 'new',
          inq.topic || 'General',
          inq.name,
          inq.email,
          inq.subject || 'Project Inquiry',
          inq.message,
          inq.notes || '',
          inq.updated_at || '',
        ]
          .map(csvCell)
          .join(',')
      ),
    ];
    const blob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `brinotech-leads-${inquiryFilter}-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice({ type: 'success', text: `Exported ${rows.length} lead${rows.length === 1 ? '' : 's'} to CSV.` });
  }

  async function handleDeleteInquiry(id: number) {
    const key = `inq-${id}`;
    if (armedDeleteId !== key) {
      setArmedDeleteId(key);
      window.setTimeout(() => setArmedDeleteId((curr) => (curr === key ? null : curr)), 3500);
      return;
    }
    setArmedDeleteId(null);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = (await res.json()) as { inquiries?: Inquiry[]; error?: string };
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      if (Array.isArray(data.inquiries)) setInquiries(data.inquiries);
      setNotice({ type: 'success', text: 'Inquiry removed.' });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Failed to remove inquiry.' });
    }
  }

  return (
    <div>
      <PageBanner
        kicker="Content & Operations Management"
        title="Brinotech Admin Portal"
        breadcrumbLabel="Admin Portal"
        bannerUrl={banners.legal}
      />

      <section className="py-12 lg:py-16 bg-slate-50 min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {notice && (
            <div
              role="alert"
              className={`mb-6 rounded-xl px-5 py-3.5 text-sm font-semibold border flex items-center justify-between gap-4 ${
                notice.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-red-50 text-red-900 border-red-200'
              }`}
            >
              <span>{notice.text}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-current opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Dismiss message"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {sessionLoading ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Checking admin session...
            </div>
          ) : !isAuthenticated ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              {authMode === 'unclaimed' ? (
                <>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#d97706] mb-1">
                    First-Time Workspace Setup
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Set Admin Passcode</h2>
                  <p className="text-sm text-slate-600 mb-6">
                    Create a private admin passcode to manage portfolio projects, page banners, contact phone number, and office address.
                  </p>
                  <form onSubmit={handleClaimSetup} className="space-y-4">
                    <div>
                      <label htmlFor="setup-pass" className="block text-xs font-bold text-slate-800 mb-1.5">
                        New Admin Passcode (min. 6 characters) *
                      </label>
                      <input
                        id="setup-pass"
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        minLength={6}
                        required
                        placeholder="Enter strong passcode"
                        className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="setup-confirm" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Confirm Passcode *
                      </label>
                      <input
                        id="setup-confirm"
                        type="password"
                        value={confirmInput}
                        onChange={(e) => setConfirmInput(e.target.value)}
                        minLength={6}
                        required
                        placeholder="Re-enter passcode"
                        className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                      />
                    </div>
                    <ActionButton type="submit" variant="primary" size="md" className="w-full" disabled={authBusy}>
                      {authBusy ? 'Configuring...' : 'Claim Admin Access & Sign In'}
                    </ActionButton>
                  </form>
                </>
              ) : (
                <>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#d97706] mb-1">
                    Protected Workspace
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Admin Sign In</h2>
                  <p className="text-sm text-slate-600 mb-6">
                    Enter your Brinotech admin passcode to manage projects, banners, and contact details.
                  </p>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label htmlFor="login-pass" className="block text-xs font-bold text-slate-800 mb-1.5">
                        Admin Passcode *
                      </label>
                      <input
                        id="login-pass"
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        required
                        placeholder="Enter admin passcode"
                        className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                      />
                    </div>
                    <ActionButton type="submit" variant="primary" size="md" className="w-full" disabled={authBusy}>
                      {authBusy ? 'Signing In...' : 'Sign In to Admin Portal'}
                    </ActionButton>
                  </form>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Workspace Header Bar */}
              <div className="rounded-2xl bg-[#0f172a] text-white p-5 sm:p-7 border border-[#fbac3b]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#fbac3b] mb-1">
                    Live Site Administration
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-1">Brinotech Site Control</h2>
                  <p className="text-xs sm:text-sm text-slate-400 mb-0">
                    All updates apply immediately across the public React frontend and persistent backend.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-3">
                    {[
                      { label: 'Visits', val: analytics?.totalVisits ?? 0 },
                      { label: 'Portfolio', val: projects.length },
                      { label: 'Banners', val: BANNER_META.length },
                      { label: 'Inquiries', val: inquiries.length },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl bg-white/5 border border-white/10 px-3 sm:px-4 py-2 sm:py-2.5 sm:min-w-[84px]"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {kpi.label}
                        </span>
                        <strong className="text-lg sm:text-xl font-extrabold text-[#fbac3b] tabular-nums">{kpi.val}</strong>
                      </div>
                    ))}
                  </div>
                  <ActionButton variant="outline-light" size="sm" onClick={handleLogout} className="w-full sm:w-auto">
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </ActionButton>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div
                className="grid grid-cols-2 md:flex md:flex-wrap gap-1.5 bg-white border border-slate-200 rounded-xl p-1.5"
                role="tablist"
                aria-label="Admin sections"
              >
                {[
                  { id: 'analytics' as AdminTab, label: 'Analytics', icon: BarChart3 },
                  { id: 'projects' as AdminTab, label: `Portfolio (${projects.length})`, icon: Briefcase },
                  { id: 'banners' as AdminTab, label: `Banners (${BANNER_META.length})`, icon: ImageIcon },
                  { id: 'settings' as AdminTab, label: 'Contact & Office', icon: MapPin },
                  { id: 'inquiries' as AdminTab, label: `Inquiries (${inquiries.length})`, icon: Mail },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveTab(t.id);
                        if (t.id === 'analytics') loadAnalytics();
                      }}
                      className={`relative min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center md:justify-start gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active ? 'text-[#fbac3b]' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="admin-active-tab"
                          transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                          className="absolute inset-0 bg-[#0f172a] rounded-lg"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 truncate">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{t.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 0: VISITOR ANALYTICS */}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  {/* Silent Auto-Forwarding Status (Admin-only visibility) */}
                  <div
                    className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      analytics?.emailForwardingActive && analytics?.whatsappForwardingActive
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold mb-0">
                        Silent Auto-Forwarding:{' '}
                        <span>
                          Email {analytics?.emailForwardingActive ? `Active (${analytics.emailTransport.toUpperCase()})` : 'Needs Setup'}
                        </span>
                        {' · '}
                        <span>
                          WhatsApp{' '}
                          {analytics?.whatsappForwardingActive
                            ? `Active (${analytics.whatsappTransport.toUpperCase()})`
                            : 'Needs Setup'}
                        </span>
                      </p>
                      <p className="text-xs opacity-90 mb-0">
                        Every form and career submission auto-saves here and forwards silently without asking the visitor.
                        {!analytics?.emailForwardingActive ? ' Set GMAIL_APP_PASSWORD for Gmail delivery.' : ''}
                        {!analytics?.whatsappForwardingActive
                          ? ' Set WHATSAPP_CALLMEBOT_PHONE + WHATSAPP_CALLMEBOT_APIKEY (or Meta/Twilio keys) for instant WhatsApp alerts.'
                          : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={loadAnalytics}
                        disabled={analyticsLoading}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-[#0f172a] text-white text-xs font-bold whitespace-nowrap hover:bg-[#1e293b] disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${analyticsLoading ? 'animate-spin' : ''}`} />
                        Refresh
                      </button>
                      <button
                        type="button"
                        onClick={handleResetAnalytics}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border transition-colors ${
                          armedDeleteId === 'analytics-reset'
                            ? 'bg-red-700 border-red-700 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-700'
                        }`}
                      >
                        {armedDeleteId === 'analytics-reset' ? 'Confirm Reset?' : 'Reset Stats'}
                      </button>
                    </div>
                  </div>

                  {/* Top Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                    {[
                      { label: 'Total Visits', val: analytics?.totalVisits ?? 0, icon: Globe },
                      { label: 'Unique Visitors', val: analytics?.uniqueVisitors ?? 0, icon: Globe },
                      { label: 'Page & CTA Clicks', val: analytics?.totalClicks ?? 0, icon: MousePointerClick },
                      { label: 'Form Submissions', val: analytics?.totalSubmissions ?? 0, icon: Mail },
                      { label: 'Conversion Rate', val: `${analytics?.conversionRate ?? 0}%`, icon: BarChart3 },
                    ].map((stat) => {
                      const StatIcon = stat.icon;
                      return (
                        <div
                          key={stat.label}
                          className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between gap-2 text-slate-500">
                            <span className="text-[11px] font-bold uppercase tracking-wider">{stat.label}</span>
                            <StatIcon className="w-4 h-4 text-[#d97706] shrink-0" aria-hidden="true" />
                          </div>
                          <strong className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                            {stat.val}
                          </strong>
                        </div>
                      );
                    })}
                  </div>

                  {/* 14-Day Activity Chart */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-0.5">Last 14 Days Visits Trend</h3>
                        <p className="text-xs text-slate-500 mb-0">
                          Daily pageviews across public pages (admin visits and crawlers excluded).
                        </p>
                      </div>
                    </div>
                    {(() => {
                      const daily = analytics?.daily || [];
                      const maxVisits = Math.max(1, ...daily.map((d) => d.visits));
                      return (
                        <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:gap-2 items-end h-40 pt-4">
                          {daily.map((d) => {
                            const pct = Math.max(d.visits > 0 ? 8 : 2, Math.round((d.visits / maxVisits) * 100));
                            return (
                              <div key={d.date} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                                <span className="text-[10px] font-bold text-slate-600 tabular-nums opacity-0 group-hover:opacity-100 transition-opacity">
                                  {d.visits}
                                </span>
                                <div
                                  title={`${d.date}: ${d.visits} visits, ${d.clicks} clicks, ${d.submissions} submissions`}
                                  className={`w-full rounded-t-md transition-all ${
                                    d.visits > 0 ? 'bg-[#0f172a] group-hover:bg-[#fbac3b]' : 'bg-slate-100'
                                  }`}
                                  style={{ height: `${pct}%` }}
                                />
                                <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 tabular-nums">
                                  {d.date.slice(5)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Countries & Form Breakdown */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">Visitors by Country</h3>
                      <p className="text-xs text-slate-500 mb-4">
                        Detected from CDN/proxy geo headers (no raw IP addresses are stored).
                      </p>
                      {!analytics || analytics.countries.length === 0 ? (
                        <p className="text-sm text-slate-500 mb-0">No country visit data recorded yet.</p>
                      ) : (
                        <div className="space-y-3">
                          {analytics.countries.map((c) => (
                            <div key={c.code} className="space-y-1">
                              <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="font-bold text-slate-900 truncate">{c.country}</span>
                                <span className="text-xs text-slate-600 tabular-nums whitespace-nowrap">
                                  <strong className="text-slate-900">{c.visits}</strong> visits · {c.clicks} clicks ·{' '}
                                  <strong className="text-emerald-700">{c.submissions}</strong> forms ({c.sharePct}%)
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full bg-[#fbac3b] rounded-full"
                                  style={{ width: `${Math.max(4, c.sharePct)}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">Form Submissions by Type</h3>
                      <p className="text-xs text-slate-500 mb-4">
                        Contact briefs, scope estimates, discovery calls, and career applications.
                      </p>
                      {!analytics || analytics.formBreakdown.length === 0 ? (
                        <p className="text-sm text-slate-500 mb-0">No form submissions tracked yet.</p>
                      ) : (
                        <div className="divide-y divide-slate-100">
                          {analytics.formBreakdown.map((f) => (
                            <div key={f.formType} className="py-2.5 flex items-center justify-between text-sm">
                              <span className="font-semibold text-slate-800">{f.formType}</span>
                              <span className="font-extrabold text-slate-900 tabular-nums">{f.count}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Top Pages & Top Clicked Buttons/Links */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                      <h3 className="text-lg font-bold text-slate-900 mb-4">Most Visited Pages</h3>
                      {!analytics || analytics.pages.length === 0 ? (
                        <p className="text-sm text-slate-500 mb-0">No page views recorded yet.</p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-sm">
                            <thead>
                              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                                <th className="py-2 pr-3">Page</th>
                                <th className="py-2 px-2 text-right">Visits</th>
                                <th className="py-2 px-2 text-right">Clicks</th>
                                <th className="py-2 pl-2 text-right">Forms</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {analytics.pages.map((p) => (
                                <tr key={p.path}>
                                  <td className="py-2.5 pr-3 font-mono text-xs text-slate-800 truncate max-w-[200px]">
                                    {p.path}
                                  </td>
                                  <td className="py-2.5 px-2 text-right font-bold tabular-nums">{p.visits}</td>
                                  <td className="py-2.5 px-2 text-right text-slate-600 tabular-nums">{p.clicks}</td>
                                  <td className="py-2.5 pl-2 text-right text-emerald-700 font-semibold tabular-nums">
                                    {p.submissions}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                      <h3 className="text-lg font-bold text-slate-900 mb-4">Most Clicked Links &amp; Buttons</h3>
                      {!analytics || analytics.topClicks.length === 0 ? (
                        <p className="text-sm text-slate-500 mb-0">No button or link clicks recorded yet.</p>
                      ) : (
                        <div className="divide-y divide-slate-100">
                          {analytics.topClicks.map((c) => (
                            <div key={c.label} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                              <span className="text-slate-800 font-medium truncate">{c.label}</span>
                              <span className="font-bold text-slate-900 tabular-nums shrink-0">{c.count}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Recent Activity Log */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Visitor Activity</h3>
                    {!analytics || analytics.recentEvents.length === 0 ? (
                      <p className="text-sm text-slate-500 mb-0">Recent visits, clicks, and submissions will appear here live.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                              <th className="py-2 pr-3">Time</th>
                              <th className="py-2 px-2">Event</th>
                              <th className="py-2 px-2">Page</th>
                              <th className="py-2 px-2">Action / Label</th>
                              <th className="py-2 pl-2">Country</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {analytics.recentEvents.map((ev, i) => (
                              <tr key={`${ev.ts}-${i}`}>
                                <td className="py-2 pr-3 font-mono text-[11px] text-slate-500 whitespace-nowrap tabular-nums">
                                  {ev.ts.replace('T', ' ').slice(5, 19)}
                                </td>
                                <td className="py-2 px-2 whitespace-nowrap">
                                  <span
                                    className={`inline-block px-2 py-0.5 rounded border text-[11px] font-bold ${
                                      ev.type === 'form_submit'
                                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                        : ev.type === 'click'
                                          ? 'bg-amber-50 text-amber-900 border-amber-200'
                                          : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                  >
                                    {ev.type === 'form_submit' ? 'Form' : ev.type === 'click' ? 'Click' : 'Visit'}
                                  </span>
                                </td>
                                <td className="py-2 px-2 font-mono text-xs text-slate-700">{ev.path}</td>
                                <td className="py-2 px-2 text-slate-800 max-w-[220px] truncate">
                                  {ev.formType || ev.label}
                                </td>
                                <td className="py-2 pl-2 text-slate-600 whitespace-nowrap">{ev.country}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 1: PORTFOLIO PROJECTS */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">Add New Portfolio Project</h3>
                        <p className="text-sm text-slate-500 mb-0">
                          Upload clean software, web, or mobile UI screenshots directly or enter an image path/URL.
                        </p>
                      </div>
                      <ActionButton variant="outline-dark" size="sm" href="/portfolio">
                        View Public Portfolio
                      </ActionButton>
                    </div>

                    <form onSubmit={handleAddProject} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-4">
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Project Name *</label>
                          <input
                            type="text"
                            value={addName}
                            onChange={(e) => setAddName(e.target.value)}
                            required
                            placeholder="e.g. FinTech Treasury Suite"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Client Location</label>
                          <input
                            type="text"
                            value={addCountry}
                            onChange={(e) => setAddCountry(e.target.value)}
                            placeholder="e.g. Germany (Berlin)"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div className="md:col-span-3">
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Category / Type *</label>
                          <input
                            type="text"
                            value={addType}
                            onChange={(e) => setAddType(e.target.value)}
                            required
                            placeholder="e.g. Mobile App, Web, AI"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Year</label>
                          <input
                            type="number"
                            value={addYear}
                            onChange={(e) => setAddYear(e.target.value)}
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm tabular-nums"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1.5">Project Summary *</label>
                        <textarea
                          rows={3}
                          value={addSummary}
                          onChange={(e) => setAddSummary(e.target.value)}
                          required
                          placeholder="Describe the build architecture, features, and business impact..."
                          className="w-full rounded-lg border border-slate-300 p-3.5 text-sm resize-y"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Technologies Used</label>
                          <input
                            type="text"
                            value={addTech}
                            onChange={(e) => setAddTech(e.target.value)}
                            placeholder="TypeScript, React, Python, PostgreSQL, Redis"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Key Deliverables</label>
                          <input
                            type="text"
                            value={addFeatures}
                            onChange={(e) => setAddFeatures(e.target.value)}
                            placeholder="1. Real-time pipeline  2. Automated invoicing"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Upload Cover Thumbnail
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setAddThumbFile(e.target.files?.[0] || null)}
                            className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 file:font-semibold hover:file:bg-slate-200"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Or Image Path / URL
                          </label>
                          <input
                            type="text"
                            value={addThumbUrl}
                            onChange={(e) => setAddThumbUrl(e.target.value)}
                            placeholder="/src/assets/... or https://..."
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Screenshots (up to 6)
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => setAddShotFiles(e.target.files)}
                            className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 file:font-semibold hover:file:bg-slate-200"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Stakeholder Name</label>
                          <input
                            type="text"
                            value={addRevName}
                            onChange={(e) => setAddRevName(e.target.value)}
                            placeholder="Optional"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Stakeholder Role</label>
                          <input
                            type="text"
                            value={addRevRole}
                            onChange={(e) => setAddRevRole(e.target.value)}
                            placeholder="Optional"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Client Quote</label>
                          <input
                            type="text"
                            value={addRevQuote}
                            onChange={(e) => setAddRevQuote(e.target.value)}
                            placeholder="Optional testimonial"
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <ActionButton type="submit" variant="primary" size="md" disabled={addingProj}>
                          <Plus className="w-4 h-4" />
                          {addingProj ? 'Publishing...' : 'Publish to Portfolio'}
                        </ActionButton>
                      </div>
                    </form>
                  </div>

                  {/* Inventory Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                      <h3 className="text-xl font-bold text-slate-900 mb-0">
                        Published Portfolio ({projects.length})
                      </h3>
                      <div className="relative w-full sm:w-auto sm:min-w-[260px]">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Filter projects..."
                          className="w-full h-10 rounded-lg border border-slate-300 pl-9 pr-3.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#0f172a] text-white text-xs uppercase tracking-wider">
                            <th className="py-3 px-4">Preview</th>
                            <th className="py-3 px-4">ID</th>
                            <th className="py-3 px-4">Project</th>
                            <th className="py-3 px-4">Category &amp; Client</th>
                            <th className="py-3 px-4">Year</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {filteredProjects.map((p) => {
                            const thumb = resolveMediaUrl(p.project_thumbnail, '/static/images/portfolio/1.jpg');
                            const isArmed = armedDeleteId === `proj-${p.id}`;
                            return (
                              <tr key={p.id} className="hover:bg-slate-50">
                                <td className="py-2.5 px-4">
                                  <img
                                    src={thumb}
                                    alt={p.name}
                                    className="w-16 h-11 rounded-md object-cover border border-slate-200 bg-slate-100"
                                  />
                                </td>
                                <td className="py-2.5 px-4 font-mono text-xs text-slate-500 tabular-nums">
                                  #{p.id}
                                </td>
                                <td className="py-2.5 px-4">
                                  <a
                                    href={`/projects/${p.id}/`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigate(`/projects/${p.id}/`);
                                    }}
                                    className="font-bold text-slate-900 hover:text-[#d97706] transition-colors"
                                  >
                                    {p.name}
                                  </a>
                                </td>
                                <td className="py-2.5 px-4">
                                  <div className="font-medium text-slate-800">{p.type || 'Custom Build'}</div>
                                  {p.client_country && (
                                    <div className="text-xs text-slate-500">{p.client_country}</div>
                                  )}
                                </td>
                                <td className="py-2.5 px-4 tabular-nums text-slate-600">{p.year || '—'}</td>
                                <td className="py-2.5 px-4 text-right whitespace-nowrap space-x-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingProj({ ...p });
                                      setEditThumbFile(null);
                                      setEditShotFiles(null);
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 hover:border-slate-900 cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProject(p)}
                                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                                      isArmed
                                        ? 'bg-red-700 text-white'
                                        : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
                                    }`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    {isArmed ? 'Confirm?' : 'Delete'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PAGE BANNERS */}
              {activeTab === 'banners' && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Website Hero &amp; Page Banners</h3>
                  <p className="text-sm text-slate-500 mb-6">
                    Upload a landscape image or paste a path/URL to update any banner across the site.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {BANNER_META.map((item) => {
                      let fileRef: HTMLInputElement | null = null;
                      const busy = bannerBusyKey === item.key;
                      const previewSrc = bannerPreviews[item.key] || banners[item.key];
                      const hasUnsavedPreview = Boolean(bannerPreviews[item.key]);
                      return (
                        <div
                          key={item.key}
                          className="rounded-xl border border-slate-200 overflow-hidden bg-white flex flex-col"
                        >
                          <div className="relative aspect-video bg-slate-900 border-b border-slate-200 overflow-hidden">
                            {hasUnsavedPreview ? (
                              <img src={previewSrc} alt={`${item.label} preview`} className="w-full h-full object-cover" />
                            ) : (
                              <SmartImage
                                src={previewSrc}
                                alt={item.label}
                                className="w-full h-full object-cover"
                              />
                            )}
                            {hasUnsavedPreview && (
                              <span className="absolute top-2 right-2 bg-[#fbac3b] text-[#0f172a] text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded">
                                Unsaved Preview
                              </span>
                            )}
                          </div>
                          <div className="p-4 flex-1 flex flex-col">
                            <h5 className="text-base font-bold text-slate-900 mb-0.5">{item.label}</h5>
                            <p className="text-xs text-slate-500 mb-3 font-mono">{item.route}</p>

                            <div className="space-y-3 mt-auto">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                  Upload New Image
                                </label>
                                <input
                                  ref={(el) => {
                                    fileRef = el;
                                  }}
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleBannerFilePick(item.key, e.target.files?.[0] || null)}
                                  className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-2.5 file:rounded file:border-0 file:bg-slate-100 file:font-semibold"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                  Or Image Path / URL
                                </label>
                                <input
                                  type="text"
                                  value={bannerUrlInputs[item.key] || ''}
                                  onChange={(e) =>
                                    setBannerUrlInputs((prev) => ({ ...prev, [item.key]: e.target.value }))
                                  }
                                  className="w-full h-9 rounded-lg border border-slate-300 px-2.5 text-xs"
                                />
                              </div>
                              <div className="flex items-center gap-2 pt-1">
                                <ActionButton
                                  variant="primary"
                                  size="sm"
                                  className="flex-1"
                                  disabled={busy}
                                  onClick={() => handleBannerSubmit(item.key, fileRef)}
                                >
                                  {busy ? 'Saving...' : 'Save Banner'}
                                </ActionButton>
                                <ActionButton
                                  variant="outline-dark"
                                  size="sm"
                                  disabled={busy}
                                  onClick={() => handleBannerReset(item.key)}
                                  title="Reset Default"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                </ActionButton>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT & OFFICE SETTINGS */}
              {activeTab === 'settings' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Contact Number &amp; Office Address</h3>
                    <p className="text-sm text-slate-500 mb-6">
                      Updates phone number, email, office street address, and social links across Footer and Contact pages.
                    </p>
                    <form onSubmit={handleSaveSettings} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="text"
                            value={setPhone}
                            onChange={(e) => setSetPhone(e.target.value)}
                            required
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Primary Contact Email *
                          </label>
                          <input
                            type="email"
                            value={setEmail}
                            onChange={(e) => setSetEmail(e.target.value)}
                            required
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1.5">
                          Office Street Address *
                        </label>
                        <input
                          type="text"
                          value={setAddress}
                          onChange={(e) => setSetAddress(e.target.value)}
                          required
                          className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1.5">
                          Business Hours / Scoping SLA
                        </label>
                        <input
                          type="text"
                          value={setHours}
                          onChange={(e) => setSetHours(e.target.value)}
                          className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">Facebook URL</label>
                          <input
                            type="url"
                            value={setFb}
                            onChange={(e) => setSetFb(e.target.value)}
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">LinkedIn URL</label>
                          <input
                            type="url"
                            value={setLi}
                            onChange={(e) => setSetLi(e.target.value)}
                            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm"
                          />
                        </div>
                      </div>
                      <ActionButton type="submit" variant="primary" size="md" disabled={savingSettings}>
                        {savingSettings ? 'Saving Settings...' : 'Save Contact & Office Settings'}
                      </ActionButton>
                    </form>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#0f172a] text-slate-200 p-7 border border-[#fbac3b]/25 flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#fbac3b]">
                        Live Public Display Preview
                      </span>
                      <h4 className="text-xl font-bold text-white mb-4">Direct Engineering Desk</h4>
                      <div>
                        <span className="block text-xs text-slate-400">Phone Number</span>
                        <span className="font-bold text-white tabular-nums">{setPhone}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-slate-400">Email Address</span>
                        <span className="font-bold text-white">{setEmail}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-slate-400">Office Address</span>
                        <span className="text-sm text-slate-200">{setAddress}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-slate-400">Availability</span>
                        <span className="text-xs text-slate-400">{setHours}</span>
                      </div>
                    </div>
                    <div className="pt-6 mt-6 border-t border-white/10">
                      <ActionButton variant="outline-light" size="sm" href="/contact">
                        Open Public Contact Page
                      </ActionButton>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: INQUIRIES */}
              {activeTab === 'inquiries' && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-0.5">
                        Client Inquiries &amp; Scope Briefs ({inquiries.length})
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mb-0">
                        Track lead stages, save internal architect notes, and export filtered records to CSV.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportInquiriesCsv}
                      disabled={filteredInquiries.length === 0}
                      className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 rounded-lg bg-[#0f172a] text-white text-xs font-bold whitespace-nowrap hover:bg-[#1e293b] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Export CSV ({filteredInquiries.length})
                    </button>
                  </div>

                  {/* Filter Tabs & Search */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter leads by status">
                      {([{ value: 'all' as const, label: 'All' }, ...LEAD_STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))]).map((tab) => {
                        const active = inquiryFilter === tab.value;
                        const count = inquiryStatusCounts[tab.value];
                        return (
                          <button
                            key={tab.value}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setInquiryFilter(tab.value)}
                            className={`min-h-[36px] px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                              active
                                ? 'bg-[#fbac3b] border-[#fbac3b] text-[#0f172a]'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                            }`}
                          >
                            {tab.label} <span className="tabular-nums opacity-75">({count})</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full lg:w-72">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                      <input
                        type="search"
                        value={inquirySearch}
                        onChange={(e) => setInquirySearch(e.target.value)}
                        placeholder="Search leads, emails, notes..."
                        aria-label="Search inquiries"
                        className="w-full h-10 rounded-lg border border-slate-300 pl-9 pr-3 text-sm text-slate-900 focus:border-[#fbac3b]"
                      />
                    </div>
                  </div>

                  {inquiries.length === 0 ? (
                    <p className="text-sm text-slate-500 mb-0">No contact inquiries or scope briefs submitted yet.</p>
                  ) : filteredInquiries.length === 0 ? (
                    <p className="text-sm text-slate-500 mb-0">No leads match the selected status or search term.</p>
                  ) : (
                    <div className="space-y-4">
                      {filteredInquiries.map((inq) => {
                        const isArmed = armedDeleteId === `inq-${inq.id}`;
                        const currentStatus = (inq.status || 'new') as InquiryStatus;
                        const statusMeta = LEAD_STATUS_OPTIONS.find((o) => o.value === currentStatus) || LEAD_STATUS_OPTIONS[0];
                        const draftNote = noteDrafts[inq.id] !== undefined ? noteDrafts[inq.id] : inq.notes || '';
                        const isNoteDirty = draftNote !== (inq.notes || '');
                        const isBusy = savingInquiryId === inq.id;
                        const justSaved = savedInquiryId === inq.id;

                        return (
                          <article
                            key={inq.id}
                            className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 hover:border-slate-300 transition-colors"
                          >
                            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                              <div className="min-w-0 flex-1 space-y-2">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                                  <span className="font-mono text-slate-500 tabular-nums">{inq.created_at}</span>
                                  <span className="font-bold text-slate-800">{inq.topic || 'General'}</span>
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-bold ${statusMeta.badgeClass}`}>
                                    {statusMeta.label}
                                  </span>
                                </div>

                                <div>
                                  <h4 className="text-base font-bold text-slate-900 mb-0.5">
                                    {inq.subject || 'Project Inquiry'}
                                  </h4>
                                  <p className="text-sm text-slate-700 mb-0">
                                    <strong className="font-semibold text-slate-900">{inq.name}</strong>
                                    {' · '}
                                    <a
                                      href={`mailto:${inq.email}`}
                                      className="text-[#0f172a] underline decoration-[#fbac3b] underline-offset-2 hover:text-[#d97706]"
                                    >
                                      {inq.email}
                                    </a>
                                  </p>
                                </div>

                                <div className="rounded-lg bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                                  {inq.message}
                                </div>
                              </div>

                              {/* Status, Notes & Remove Controls */}
                              <div className="lg:w-80 shrink-0 space-y-3 border-t lg:border-t-0 lg:border-l border-slate-200 pt-3 lg:pt-0 lg:pl-4">
                                <div>
                                  <label
                                    htmlFor={`inq-status-${inq.id}`}
                                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                                  >
                                    Lead Status
                                  </label>
                                  <select
                                    id={`inq-status-${inq.id}`}
                                    value={currentStatus}
                                    disabled={isBusy}
                                    onChange={(e) => handleUpdateInquiry(inq.id, { status: e.target.value as InquiryStatus })}
                                    className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 focus:border-[#fbac3b] disabled:opacity-60"
                                  >
                                    {LEAD_STATUS_OPTIONS.map((opt) => (
                                      <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div>
                                  <label
                                    htmlFor={`inq-note-${inq.id}`}
                                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                                  >
                                    Internal Notes
                                  </label>
                                  <textarea
                                    id={`inq-note-${inq.id}`}
                                    rows={2}
                                    maxLength={2000}
                                    value={draftNote}
                                    onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))}
                                    placeholder="Add follow-up summary, quote sent, or next step..."
                                    className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#fbac3b] resize-y"
                                  />
                                  <div className="flex items-center justify-between gap-2 mt-2">
                                    <button
                                      type="button"
                                      disabled={isBusy || (!isNoteDirty && !justSaved)}
                                      onClick={() => handleUpdateInquiry(inq.id, { notes: draftNote })}
                                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-[#0f172a] text-white text-xs font-bold whitespace-nowrap hover:bg-[#1e293b] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                    >
                                      {justSaved ? (
                                        <>
                                          <Check className="w-3.5 h-3.5 text-[#fbac3b]" aria-hidden="true" />
                                          Saved
                                        </>
                                      ) : isBusy ? (
                                        'Saving...'
                                      ) : (
                                        'Save Note'
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteInquiry(inq.id)}
                                      className={`min-h-[36px] px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                        isArmed
                                          ? 'bg-red-700 text-white'
                                          : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
                                      }`}
                                    >
                                      {isArmed ? 'Confirm?' : 'Remove'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Edit Project Modal */}
      <AnimatePresence>
        {editingProj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] bg-slate-950/75 backdrop-blur-sm flex items-start lg:items-center justify-center p-3 sm:p-5 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setEditingProj(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-2xl my-2 sm:my-6 lg:my-auto"
            >
              <button
                type="button"
                onClick={() => setEditingProj(null)}
                aria-label="Close edit project modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-slate-200 inline-flex items-center justify-center hover:bg-slate-900 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-xl font-bold text-slate-900 mb-1">Edit Portfolio Project</h3>
              <p className="text-sm text-slate-500 mb-5">
                Update project copy, replace cover image, or upload new gallery screenshots.
              </p>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-slate-800 mb-1">Project Name *</label>
                    <input
                      type="text"
                      value={editingProj.name}
                      onChange={(e) => setEditingProj({ ...editingProj, name: e.target.value })}
                      required
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-bold text-slate-800 mb-1">Client Location</label>
                    <input
                      type="text"
                      value={editingProj.client_country || ''}
                      onChange={(e) => setEditingProj({ ...editingProj, client_country: e.target.value })}
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-slate-800 mb-1">Year</label>
                    <input
                      type="number"
                      value={editingProj.year || ''}
                      onChange={(e) =>
                        setEditingProj({ ...editingProj, year: e.target.value ? Number(e.target.value) : null })
                      }
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Category / Type</label>
                    <input
                      type="text"
                      value={editingProj.type || ''}
                      onChange={(e) => setEditingProj({ ...editingProj, type: e.target.value })}
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Technologies Used</label>
                    <input
                      type="text"
                      value={editingProj.technologies_used || ''}
                      onChange={(e) => setEditingProj({ ...editingProj, technologies_used: e.target.value })}
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Summary *</label>
                  <textarea
                    rows={3}
                    value={editingProj.summary}
                    onChange={(e) => setEditingProj({ ...editingProj, summary: e.target.value })}
                    required
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm resize-y"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Key Deliverables</label>
                  <textarea
                    rows={2}
                    value={editingProj.project_features || ''}
                    onChange={(e) => setEditingProj({ ...editingProj, project_features: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm resize-y"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Replace Thumbnail File</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setEditThumbFile(e.target.files?.[0] || null)}
                      className="w-full text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Thumbnail Path / URL</label>
                    <input
                      type="text"
                      value={editingProj.project_thumbnail || ''}
                      onChange={(e) => setEditingProj({ ...editingProj, project_thumbnail: e.target.value })}
                      className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Replace Screenshots</label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => setEditShotFiles(e.target.files)}
                      className="w-full text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <ActionButton variant="outline-dark" size="sm" onClick={() => setEditingProj(null)}>
                    Cancel
                  </ActionButton>
                  <ActionButton type="submit" variant="primary" size="sm" disabled={savingEdit}>
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </ActionButton>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
