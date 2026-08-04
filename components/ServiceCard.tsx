'use client';

import React from 'react';
import { ExternalLink, RefreshCw, Server, Clock, AlertCircle } from 'lucide-react';
import { MonitoredService } from '@/types/service';

interface ServiceCardProps {
  service: MonitoredService;
  onRecheck: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onRecheck }) => {
  const isChecking = service.status === 'checking';
  const isUp = service.status === 'up';
  const isDegraded = service.status === 'degraded';
  const isDown = service.status === 'down';

  return (
    <div className="gk-glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between group hover:border-violet-500/40 relative overflow-hidden transition-all duration-300">
      {/* Background Accent Glow */}
      <div
        className={`absolute -right-10 -bottom-10 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
          isUp
            ? 'bg-emerald-500/10 group-hover:bg-emerald-500/20'
            : isDegraded
            ? 'bg-amber-500/10 group-hover:bg-amber-500/20'
            : isDown
            ? 'bg-rose-500/10 group-hover:bg-rose-500/20'
            : 'bg-violet-500/10'
        }`}
      />

      <div>
        {/* Card Top Row: Title, Host Badge & Status */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-xl font-bold text-white tracking-wide group-hover:text-violet-300 transition-colors">
                {service.name}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-400 font-medium border border-white/[0.08]">
                {service.hostPlatform}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              {service.displayDomain}
            </p>
          </div>

          {/* Status Badge */}
          <div className="shrink-0">
            {isChecking && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/30">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Checking...</span>
              </span>
            )}
            {isUp && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-glow-emerald">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-emerald" />
                <span>Operational</span>
              </span>
            )}
            {isDegraded && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-glow-amber">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Degraded</span>
              </span>
            )}
            {isDown && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30 shadow-glow-rose">
                <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse-rose" />
                <span>Unreachable</span>
              </span>
            )}
          </div>
        </div>

        {/* Service Description */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-6 leading-relaxed">
          {service.description}
        </p>
      </div>

      <div>
        {/* Metrics Row */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Latency</span>
              <span className="text-xs font-bold text-slate-200">
                {service.responseTimeMs ? `${service.responseTimeMs} ms` : '--'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Server className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">HTTP Code</span>
              <span className="text-xs font-bold text-slate-200">
                {service.statusCode ? `${service.statusCode}` : '--'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
          {/* Re-check Button */}
          <button
            onClick={() => onRecheck(service.id)}
            disabled={isChecking}
            title="Re-check status"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
            <span>Re-check</span>
          </button>

          {/* Launch Site Button */}
          <a
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-violet-300 hover:text-white bg-violet-600/20 hover:bg-violet-600/40 border border-violet-500/30 transition-all shadow-sm"
          >
            <span>Visit Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
