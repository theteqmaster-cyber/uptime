'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { StatsOverview } from '@/components/StatsOverview';
import { ServiceCard } from '@/components/ServiceCard';
import { SplashScreen } from '@/components/SplashScreen';
import { MonitoredService, CheckResult } from '@/types/service';
import { Sparkles } from 'lucide-react';

const INITIAL_SERVICES: MonitoredService[] = [
  {
    id: 'mphathisi',
    name: 'Mphathisi',
    displayDomain: 'mphathisi.com',
    url: 'https://mphathisi.com',
    hostPlatform: 'Vercel / Render',
    description: 'Main personal website and developer portfolio hub.',
    iconName: 'Globe',
    status: 'checking',
  },
  {
    id: 'studybreak',
    name: 'Study Break',
    displayDomain: 'studybreak.mphathisi.com',
    url: 'https://studybreak.mphathisi.com',
    hostPlatform: 'Vercel / Render',
    description: 'Productivity break timer and study session platform.',
    iconName: 'Clock',
    status: 'checking',
  },
  {
    id: 'cv',
    name: 'CV',
    displayDomain: 'cv.mphathisi.com',
    url: 'https://cv.mphathisi.com',
    hostPlatform: 'Vercel / Render',
    description: 'Interactive resume and professional experience profile.',
    iconName: 'FileText',
    status: 'checking',
  },
  {
    id: 'okotunes',
    name: 'Oko Tunes',
    displayDomain: 'okotunes.mphathisi.com',
    url: 'https://okotunes.mphathisi.com',
    hostPlatform: 'Render',
    description: 'Local music streaming app and playlist management service.',
    iconName: 'Music',
    status: 'checking',
  },
  {
    id: 'idevmight',
    name: 'iDevMight',
    displayDomain: 'idevmight.mphathisi.com',
    url: 'https://idevmight.mphathisi.com',
    hostPlatform: 'Vercel / Render',
    description: 'Software development agency and technology showcase.',
    iconName: 'Code',
    status: 'checking',
  },
  {
    id: 'idevmight29k',
    name: 'iDevMight29K Hub',
    displayDomain: 'idevmight29k.vercel.app',
    url: 'https://idevmight29k.vercel.app',
    hostPlatform: 'Vercel',
    description: 'M.P.A.S innovation foundation & engineering showcase hub.',
    iconName: 'Code',
    status: 'checking',
  },
  {
    id: 'idevmight29kblog',
    name: 'iDevMight29K Blog',
    displayDomain: 'idevmight29kblog.vercel.app',
    url: 'https://idevmight29kblog.vercel.app',
    hostPlatform: 'Vercel',
    description: 'Engineering journal covering Zwanane, Gateway, AI & security.',
    iconName: 'FileText',
    status: 'checking',
  },
  {
    id: 'mphathisim',
    name: 'MphathisiM Profile',
    displayDomain: 'mphathisim.vercel.app',
    url: 'https://mphathisim.vercel.app',
    hostPlatform: 'Vercel',
    description: 'Mphathisi Ndlovu Team Lead portfolio under iDevMight29K.',
    iconName: 'Globe',
    status: 'checking',
  },
  {
    id: 'notak',
    name: 'Notak',
    displayDomain: 'notak.mphathisi.com',
    url: 'https://notak.mphathisi.com',
    hostPlatform: 'Cloudflare Tunnel',
    description: 'Private Gateway & Notak bridge endpoint.',
    iconName: 'Edit',
    status: 'checking',
  },
];

const CACHE_KEY = 'uptime_services_cache_v2';
const CACHE_TTL_MS = 2 * 60 * 1000;

export default function Home() {
  const [services, setServices] = useState<MonitoredService[]>(INITIAL_SERVICES);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastCheckedTime, setLastCheckedTime] = useState<string | null>(null);
  const [currentWallpaper, setCurrentWallpaper] = useState<string>('wp4.jpg');
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Probe single service on-demand
  const checkSingleService = async (service: MonitoredService): Promise<MonitoredService> => {
    try {
      const res = await fetch(`/api/check?url=${encodeURIComponent(service.url)}`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data: CheckResult = await res.json();
      return {
        ...service,
        status: data.status,
        statusCode: data.statusCode,
        responseTimeMs: data.responseTimeMs,
        lastChecked: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        errorMessage: data.error,
      };
    } catch (err: any) {
      return {
        ...service,
        status: 'down',
        statusCode: 500,
        responseTimeMs: 0,
        lastChecked: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        errorMessage: err.message || 'Probing failed',
      };
    }
  };

  // Check all services on-demand
  const checkAllServices = useCallback(async (force = false) => {
    setIsRefreshing(true);

    if (!force) {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          const isFresh = Date.now() - parsed.timestamp < CACHE_TTL_MS;
          if (isFresh && Array.isArray(parsed.services) && parsed.services.length === INITIAL_SERVICES.length) {
            setServices(parsed.services);
            setLastCheckedTime(parsed.formattedTime);
            setIsRefreshing(false);
            return;
          }
        }
      } catch (e) {}
    }

    setServices((prev) =>
      prev.map((s) => ({ ...s, status: 'checking' }))
    );

    const updatedServices = await Promise.all(
      INITIAL_SERVICES.map((service) => checkSingleService(service))
    );

    const nowFormatted = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setServices(updatedServices);
    setLastCheckedTime(nowFormatted);
    setIsRefreshing(false);

    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          timestamp: Date.now(),
          formattedTime: nowFormatted,
          services: updatedServices,
        })
      );
    } catch (e) {}
  }, []);

  const handleRecheckSingle = async (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'checking' } : s))
    );
    const target = services.find((s) => s.id === id);
    if (!target) return;

    const updated = await checkSingleService(target);
    setServices((prev) => {
      const nextList = prev.map((s) => (s.id === id ? updated : s));
      try {
        const nowFormatted = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            formattedTime: nowFormatted,
            services: nextList,
          })
        );
      } catch (e) {}
      return nextList;
    });
  };

  useEffect(() => {
    checkAllServices(false);
  }, [checkAllServices]);

  const filteredServices = services.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.displayDomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const upCount = services.filter((s) => s.status === 'up' || s.status === 'degraded').length;

  return (
    <div className="min-h-screen relative">
      {/* Animated Intro Splash Screen */}
      {showSplash && (
        <SplashScreen
          onComplete={() => setShowSplash(false)}
          isDataReady={!isRefreshing}
        />
      )}

      {/* Dynamic Glopkit Wallpaper Background */}
      <div
        className="gk-wallpaper-bg"
        style={{ backgroundImage: `url('/wallpapers/${currentWallpaper}')` }}
      />
      <div className="gk-wallpaper-overlay" />

      {/* Ambient Orbs */}
      <div className="gk-glow-orb-1" />
      <div className="gk-glow-orb-2" />

      {/* Main Layout Container */}
      <div className="flex min-h-screen relative z-10">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentWallpaper={currentWallpaper}
          setWallpaper={setCurrentWallpaper}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full flex flex-col justify-between">
          <div>
            <Header
              onRefreshAll={() => checkAllServices(true)}
              isRefreshing={isRefreshing}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              upCount={upCount}
              totalCount={services.length}
              lastCheckedTime={lastCheckedTime}
            />

            <StatsOverview services={services} />

            <section className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-lg text-white drop-shadow-sm">
                    Monitored Web Services
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-600/30 text-violet-200 border border-violet-400/30 font-semibold backdrop-blur-md">
                    {filteredServices.length} Sites
                  </span>
                </div>

                <div className="text-xs text-slate-300/80 font-medium hidden sm:block">
                  Click &quot;Visit Site&quot; to open target in a new tab
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onRecheck={handleRecheckSingle}
                  />
                ))}
              </div>

              {filteredServices.length === 0 && (
                <div className="gk-glass-panel rounded-2xl p-12 text-center border border-white/10 my-6 backdrop-blur-xl">
                  <Sparkles className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                  <h4 className="font-display text-base font-semibold text-slate-200">
                    No matching sites found
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Try searching for &quot;Study Break&quot;, &quot;CV&quot;, &quot;Oko Tunes&quot;, or &quot;mphathisi.com&quot;
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Suspended Footer for Mobile view */}
          <footer className="md:hidden pt-6 pb-2 text-left space-y-0.5">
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
          </footer>
        </main>
      </div>
    </div>
  );
}
