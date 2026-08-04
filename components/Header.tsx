'use client';

import React from 'react';
import { RefreshCw, Search, ShieldCheck, AlertTriangle } from 'lucide-react';

interface HeaderProps {
  onRefreshAll: () => void;
  isRefreshing: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  upCount: number;
  totalCount: number;
  lastCheckedTime: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  onRefreshAll,
  isRefreshing,
  searchQuery,
  setSearchQuery,
  upCount,
  totalCount,
  lastCheckedTime,
}) => {
  const allUp = totalCount > 0 && upCount === totalCount;

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
      <div>
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            System Overview
          </h2>
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              allUp
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-glow-emerald'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
            }`}
          >
            {allUp ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>All Systems Operational ({upCount}/{totalCount})</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{upCount}/{totalCount} Systems Up</span>
              </>
            )}
          </div>
        </div>
        <p className="text-slate-400 text-sm mt-1">
          Instant status monitoring for mphathisi.com services
          {lastCheckedTime && (
            <span className="text-slate-500 text-xs ml-2">
              • Last checked {lastCheckedTime}
            </span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        {/* Search Bar */}
        <div className="relative flex-1 md:w-64">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search sites..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/60 transition-all"
          />
        </div>

        {/* Refresh All Button */}
        <button
          onClick={onRefreshAll}
          disabled={isRefreshing}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-95 transition-all duration-200 shadow-lg shadow-violet-600/30 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Probing...' : 'Check All'}</span>
        </button>
      </div>
    </header>
  );
};
