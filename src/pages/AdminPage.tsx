import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Image as ImageIcon,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { BannerPageKey, Inquiry, Project } from '../types';
import { resolveMediaUrl } from '../types';
import { useSite } from '../context/SiteContext';
import { ActionButton } from '../components/ui/ActionButton';
import { PageBanner, SmartImage } from '../components/ui/MotionPrimitives';

type AdminTab = 'projects' | 'banners' | 'settings' | 'inquiries';

const BANNER_META: Array<{ key: BannerPageKey; label: string; route: string }> = [
  { key: 'home', label: 'Home Hero Banner', route: '/' },
  { key: 'about', label: 'About Us Banner', route: '/about' },
  { key: 'services', label: 'Services Banner', route: '/services' },
  { key: 'portfolio', label: 'Portfolio & Case Studies', route: '/portfolio' },
  { key: 'contact', label: 'Contact Page Banner', route: '/contact' },
  { key: 'careers', label: 'Careers Page Banner', route: '/careers' },
  { key: 'legal', label: 'Terms, Privacy & Admin', route: '/terms-and-conditions' },
];

export function AdminPage() {
  const { projects, setProjects, banners, setBanners, siteSettings, setSiteSettings, navigate } = useSite();

  const [sessionLoading, setSessionLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'env' | 'claimed' | 'unclaimed'>('unclaimed');
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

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

  // Banners URL state
  const [bannerUrlInputs, setBannerUrlInputs] = useState<Record<BannerPageKey, string>>(banners);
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

  async function loadInquiries() {
    try {
      const res = await fetch('/api/inquiries', { credentials: 'same-origin' });
      if (res.ok) {
        const list = (await res.json()) as Inquiry[];
        setInquiries(Array.isArray(list) ? list : []);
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
                  <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-3">
                    {[
                      { label: 'Portfolio', val: projects.length },
                      { label: 'Banners', val: BANNER_META.length },
                      { label: 'Inquiries', val: inquiries.length },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl bg-white/5 border border-white/10 px-3 sm:px-4 py-2 sm:py-2.5 sm:min-w-[92px]"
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
                      onClick={() => setActiveTab(t.id)}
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
                      return (
                        <div
                          key={item.key}
                          className="rounded-xl border border-slate-200 overflow-hidden bg-white flex flex-col"
                        >
                          <div className="aspect-video bg-slate-900 border-b border-slate-200 overflow-hidden">
                            <SmartImage
                              src={banners[item.key]}
                              alt={item.label}
                              className="w-full h-full object-cover"
                            />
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
                <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Client Inquiries &amp; Scope Briefs ({inquiries.length})
                  </h3>
                  {inquiries.length === 0 ? (
                    <p className="text-sm text-slate-500 mb-0">No contact inquiries or scope briefs submitted yet.</p>
                  ) : (
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#0f172a] text-white text-xs uppercase tracking-wider">
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4">Track</th>
                            <th className="py-3 px-4">Client</th>
                            <th className="py-3 px-4">Subject &amp; Brief</th>
                            <th className="py-3 px-4 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {inquiries.map((inq) => {
                            const isArmed = armedDeleteId === `inq-${inq.id}`;
                            return (
                              <tr key={inq.id} className="hover:bg-slate-50">
                                <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                  {inq.created_at}
                                </td>
                                <td className="py-3 px-4 font-medium text-slate-800">{inq.topic || 'General'}</td>
                                <td className="py-3 px-4">
                                  <div className="font-bold text-slate-900">{inq.name}</div>
                                  <div className="text-xs text-slate-500">{inq.email}</div>
                                </td>
                                <td className="py-3 px-4 max-w-md">
                                  <div className="font-bold text-slate-900 mb-1">
                                    {inq.subject || 'Project Inquiry'}
                                  </div>
                                  <div className="text-xs text-slate-600 whitespace-pre-line">{inq.message}</div>
                                </td>
                                <td className="py-3 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteInquiry(inq.id)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                      isArmed
                                        ? 'bg-red-700 text-white'
                                        : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
                                    }`}
                                  >
                                    {isArmed ? 'Confirm?' : 'Remove'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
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
