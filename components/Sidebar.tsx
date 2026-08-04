'use client';

import React from 'react';
import { LayoutDashboard, Globe, Activity, ShieldCheck, Settings, Image as ImageIcon } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentWallpaper: string;
  setWallpaper: (wp: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentWallpaper,
  setWallpaper,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', label: 'Monitored Sites', icon: Globe },
    { id: 'analytics', label: 'Performance', icon: Activity },
    { id: 'infrastructure', label: 'Render / Vercel', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const wallpapers = [
    { id: 'wp4.jpg', label: 'Landscape' },
    { id: 'wp1.jpg', label: 'Lush Forest' },
    { id: 'wp5.jpg', label: 'Moody Pines' },
    { id: 'wp3.jpg', label: 'Mountain Vista' },
    { id: 'wp2.jpg', label: 'Alpine Peak' },
  ];

  return (
    <aside className="w-64 gk-glass-sidebar hidden md:flex flex-col justify-between p-6 h-screen sticky top-0 z-20">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-600/40 border border-white/20">
            <Activity className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-white tracking-wide drop-shadow-md">
              Uptime
            </h1>
            <p className="text-xs text-purple-200/80 font-medium">Mphathisi Monitor</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/90 to-fuchsia-600/80 text-white shadow-lg shadow-violet-600/30 border border-white/20 backdrop-blur-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-300'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Floating Area (No Card Container) */}
      <div className="space-y-4 px-2">
        {/* Floating Wallpaper Thumbnails */}
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-2 drop-shadow-sm">
            <ImageIcon className="w-3 h-3" />
            <span>Wallpapers</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {wallpapers.map((wp) => (
              <button
                key={wp.id}
                onClick={() => setWallpaper(wp.id)}
                title={wp.label}
                className={`h-7 rounded-lg overflow-hidden border transition-all relative ${
                  currentWallpaper === wp.id
                    ? 'border-fuchsia-400 scale-105 shadow-md shadow-fuchsia-500/50 ring-1 ring-fuchsia-400'
                    : 'border-white/20 opacity-70 hover:opacity-100 hover:border-white/40'
                }`}
              >
                <img
                  src={`/wallpapers/${wp.id}`}
                  alt={wp.label}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Suspended Floating Text (2 lines, no card background) */}
        <div className="pt-2 border-t border-white/10 text-left space-y-0.5">
          <p className="text-xs text-slate-200/90 font-medium tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Prepared by the Teqmaster
          </p>
          <a
            href="https://www.mphathisi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-violet-300 hover:text-white transition-colors duration-150 inline-block drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] hover:underline underline-offset-2"
          >
            mphathisi.com
          </a>
        </div>
      </div>
    </aside>
  );
};
