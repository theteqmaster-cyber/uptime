'use client';

import React from 'react';
import { Globe, CheckCircle2, Zap, Percent } from 'lucide-react';
import { MonitoredService } from '@/types/service';

interface StatsOverviewProps {
  services: MonitoredService[];
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ services }) => {
  const total = services.length;
  const upCount = services.filter((s) => s.status === 'up' || s.status === 'degraded').length;
  
  // Calculate average response time
  const checkedServices = services.filter((s) => s.responseTimeMs && s.responseTimeMs > 0);
  const avgLatency = checkedServices.length > 0
    ? Math.round(checkedServices.reduce((acc, curr) => acc + (curr.responseTimeMs || 0), 0) / checkedServices.length)
    : 0;

  const uptimePercentage = total > 0 ? Math.round((upCount / total) * 100) : 100;

  const stats = [
    {
      title: 'Monitored Sites',
      value: total,
      subtitle: 'Target Services',
      icon: Globe,
      color: 'from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/20',
    },
    {
      title: 'Systems Online',
      value: `${upCount} / ${total}`,
      subtitle: `${uptimePercentage}% operational`,
      icon: CheckCircle2,
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/20',
    },
    {
      title: 'Average Latency',
      value: avgLatency > 0 ? `${avgLatency} ms` : '--',
      subtitle: avgLatency < 500 ? 'Fast response' : 'Standard speed',
      icon: Zap,
      color: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/20',
    },
    {
      title: 'Global Health',
      value: `${uptimePercentage}%`,
      subtitle: 'On-Demand Verification',
      icon: Percent,
      color: 'from-indigo-500/20 to-blue-500/10 text-indigo-400 border-indigo-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="gk-glass-panel rounded-2xl p-5 border border-white/5 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {stat.title}
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {stat.value}
                </h3>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br border ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 font-medium">
              {stat.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};
