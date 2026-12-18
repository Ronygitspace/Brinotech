import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const baseClass =
    variant === 'dark'
      ? 'bg-white/10 hover:bg-[#fbac3b] text-white hover:text-[#0f172a] border-white/15'
      : 'bg-slate-900 hover:bg-[#fbac3b] text-white hover:text-[#0f172a] border-slate-900';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${baseClass}`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Install Offline App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${baseClass}`}
        >
          <Share className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-install-title"
          >
            <div className="relative w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl text-slate-900">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install instructions"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-900 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 id="ios-pwa-install-title" className="text-lg font-extrabold text-slate-900 pr-8 mb-2">
                Install Brinotech App
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Save Brinotech to your iPhone or iPad for instant access—even offline:
              </p>
              <ol className="space-y-2 text-sm text-slate-800 font-medium list-decimal pl-5 mb-5">
                <li>
                  Tap the <strong>Share</strong> icon in your Safari toolbar.
                </li>
                <li>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[42px] rounded-xl bg-[#0f172a] hover:bg-[#fbac3b] hover:text-[#0f172a] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
