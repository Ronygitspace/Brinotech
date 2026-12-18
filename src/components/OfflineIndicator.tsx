import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function OfflineIndicator() {
  const { isOnline, pendingOfflineCount, syncingOffline } = useSite();

  if (isOnline && !syncingOffline && pendingOfflineCount === 0) {
    return null;
  }

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-[#0f172a] border border-[#fbac3b]/50 px-3.5 py-2.5 text-xs font-bold text-white shadow-[0_14px_30px_rgba(15,23,42,0.28)] max-w-[calc(100vw-130px)]"
      >
        <WifiOff className="w-3.5 h-3.5 text-[#fbac3b] shrink-0" aria-hidden="true" />
        <span className="truncate">
          Offline Mode &middot; Cached pages active
          {pendingOfflineCount > 0 ? ` (${pendingOfflineCount} queued)` : ''}
        </span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-emerald-700 border border-emerald-400/30 px-3.5 py-2.5 text-xs font-bold text-white shadow-lg"
    >
      <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
      <span>Back online &middot; Syncing queued inquiry...</span>
    </div>
  );
}
