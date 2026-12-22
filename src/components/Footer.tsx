import React from 'react';
import { Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppUrl } from '../types';
import { ActionButton } from './ui/ActionButton';

export function Footer() {
  const { siteSettings, navigate, openEstimateModal } = useSite();
  const safePhone = siteSettings.phone || '+880 1787-706302';
  const safeTel = safePhone.replace(/[^+\d]/g, '');
  const whatsappHref = buildWhatsAppUrl(safePhone);
  const safeEmail = siteSettings.email || 'info@brinotech.net';
  const safeAddress = siteSettings.address || 'House: 76/A, Road: 11, Banani, Dhaka 1213, Bangladesh';
  const safeHours = siteSettings.hours || 'Mon–Fri · 48h Scoping SLA for All New Inquiries';
  const safeFb = /^https?:\/\//i.test(siteSettings.facebookUrl || '')
    ? siteSettings.facebookUrl
    : 'https://www.facebook.com/profile.php?id=61550863757847';
  const safeLi = /^https?:\/\//i.test(siteSettings.linkedinUrl || '')
    ? siteSettings.linkedinUrl
    : 'https://www.linkedin.com/company/brino-tech/';

  const navLink = (label: string, path: string) => (
    <li key={path + label}>
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          navigate(path);
        }}
        className="text-sm text-slate-300 hover:text-[#fbac3b] transition-colors inline-block py-1"
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="bg-[#0b1120] text-slate-300 border-t border-white/10 pt-12 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Commercial Pre-Footer Band */}
        <div className="rounded-2xl bg-gradient-to-br from-[#111c33] via-[#0f172a] to-[#0b1120] border border-white/10 p-6 sm:p-9 lg:p-10 mb-10 sm:mb-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#fbac3b] mb-2">
                Start Your Next Release
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                Ready to scope your software or AI platform?
              </h3>
              <p className="text-sm sm:text-base text-slate-300 mb-0">
                Speak directly with a senior architect and receive a milestone roadmap and fixed estimate within 48 hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <ActionButton
                variant="primary"
                size="md"
                showArrow
                onClick={() => openEstimateModal('Free 5-Day Technical Blueprint')}
              >
                Claim Free Estimate
              </ActionButton>
              <ActionButton variant="outline-light" size="md" href="/contact">
                Contact Team
              </ActionButton>
            </div>
          </div>
        </div>

        {/* 4-Column Structured Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block"
            >
              <img
                src="/static/images/logo.png"
                alt="Brinotech"
                className="h-10 sm:h-11 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Custom software, web engineering, native mobile applications, and private AI platforms delivered for global enterprises since 2016.
            </p>
            <p className="text-xs font-semibold text-slate-400">
              100% IP Ownership &middot; NDA &amp; SLA Backed &middot; EU / US Timezone Overlap
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={safeFb}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brinotech on Facebook"
                className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 inline-flex items-center justify-center text-slate-200 hover:bg-[#fbac3b] hover:text-[#0f172a] hover:border-[#fbac3b] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={safeLi}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brinotech on LinkedIn"
                className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 inline-flex items-center justify-center text-slate-200 hover:bg-[#fbac3b] hover:text-[#0f172a] hover:border-[#fbac3b] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Brinotech on WhatsApp"
                className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 inline-flex items-center justify-center text-slate-200 hover:bg-[#16a34a] hover:text-white hover:border-[#16a34a] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:contents">
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">Capabilities</h4>
              <ul className="space-y-1.5">
                {navLink('Custom Software', '/services/custom-software')}
                {navLink('Private LLM & RAG', '/services/private-llm-rag')}
                {navLink('AI Automation Workflow', '/services/ai-automation-workflows')}
                {navLink('AI Voice Agents', '/services/ai-voice-agents')}
                {navLink('Mobile Apps', '/services/mobile-apps')}
                {navLink('Web Engineering', '/services/web-engineering')}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">Company</h4>
              <ul className="space-y-1.5">
                {navLink('Home', '/')}
                {navLink('Portfolio', '/portfolio')}
                {navLink('About Us', '/about')}
                {navLink('Careers', '/careers')}
                {navLink('Contact', '/contact')}
              </ul>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">Direct Engineering Desk</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${safeTel}`}
                  className="inline-flex items-center gap-3 text-white font-semibold hover:text-[#fbac3b] transition-colors py-0.5"
                >
                  <Phone className="w-4 h-4 text-[#fbac3b] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{safePhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white font-semibold hover:text-[#4ade80] transition-colors py-0.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#4ade80] shrink-0" aria-hidden="true" />
                  <span>WhatsApp 1-Click Chat</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${safeEmail}`}
                  className="inline-flex items-center gap-3 text-white font-semibold hover:text-[#fbac3b] transition-colors break-all py-0.5"
                >
                  <Mail className="w-4 h-4 text-[#fbac3b] shrink-0" aria-hidden="true" />
                  <span>{safeEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(safeAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-slate-300 hover:text-[#fbac3b] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#fbac3b] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{safeAddress}</span>
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1">{safeHours}</li>
            </ul>
          </div>
        </div>

        {/* Global Markets Internal Links Bar */}
        <div className="py-4 border-b border-white/10 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-400">Global Markets:</span>
          {[
            ['Dhaka, BD', '/locations/dhaka-bangladesh'],
            ['Dubai / UAE', '/locations/dubai-uae'],
            ['United States', '/locations/usa'],
            ['United Kingdom', '/locations/uk'],
            ['Australia', '/locations/australia'],
            ['Canada', '/locations/canada'],
            ['India', '/locations/india'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                navigate(href);
              }}
              className="text-slate-300 hover:text-[#fbac3b] transition-colors py-0.5"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Quiet Legal Bar */}
        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} <span className="text-[#fbac3b] font-semibold">Brinotech</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a
              href="/terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                navigate('/terms-and-conditions');
              }}
              className="hover:text-[#fbac3b] transition-colors py-1"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy');
              }}
              className="hover:text-[#fbac3b] transition-colors py-1"
            >
              Privacy Policy
            </a>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                navigate('/admin');
              }}
              className="hover:text-[#fbac3b] transition-colors py-1"
            >
              Admin Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
