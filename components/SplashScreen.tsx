'use client';

import React, { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
  isDataReady: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, isDataReady }) => {
  const [phase, setPhase] = useState<'ecg' | 'title' | 'progress' | 'fadeout'>('ecg');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('Initializing system check...');

  const statusMessages = [
    'Connecting to Vercel & Render nodes...',
    'Probing mphathisi.com core...',
    'Checking Study Break & CV services...',
    'Verifying Oko Tunes audio streaming node...',
    'Checking iDevMight & Notak status...',
    'Finalizing health report...',
  ];

  // Timeline Controller
  useEffect(() => {
    // 1. ECG Heartbeat line phase (0s - 1.5s)
    const titleTimer = setTimeout(() => {
      setPhase('title');
    }, 1200);

    // 2. Progress Ring phase (2s)
    const progressTimer = setTimeout(() => {
      setPhase('progress');
    }, 2200);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(progressTimer);
    };
  }, []);

  // Smooth Progress Counter (2.2s -> 6.8s)
  useEffect(() => {
    if (phase !== 'progress' && phase !== 'title') return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + 2;
        // Update status message dynamically based on progress %
        const msgIdx = Math.min(
          Math.floor((next / 100) * statusMessages.length),
          statusMessages.length - 1
        );
        setStatusMessage(statusMessages[msgIdx]);
        return next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [phase]);

  // Transition to Fadeout when 100% complete
  useEffect(() => {
    if (progress >= 100) {
      const fadeoutTimer = setTimeout(() => {
        setPhase('fadeout');
      }, 400);

      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1100);

      return () => {
        clearTimeout(fadeoutTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress, onComplete]);

  if (phase === 'fadeout' && progress === 100) {
    // Keep rendering during opacity transition
  }

  // Calculate SVG stroke offset for circular loader
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070510] transition-all duration-700 ${
        phase === 'fadeout' ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Lighting Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-violet-600/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">

        {/* Phase 1: Animated ECG Pulse Waveform Line */}
        <div className="w-full max-w-xs h-16 mb-6 flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 500 150"
            className="w-full h-full text-fuchsia-500 drop-shadow-[0_0_12px_rgba(224,64,251,0.8)]"
          >
            <path
              d="M0 75 L120 75 L140 30 L165 125 L190 10 L215 140 L235 60 L255 85 L275 75 L500 75"
              fill="none"
              stroke="url(#ecg-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg-draw"
            />
            <defs>
              <linearGradient id="ecg-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#E040FB" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Phase 2: Brand Header & Subtitle */}
        <div
          className={`transition-all duration-700 transform ${
            phase !== 'ecg'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/40 border border-white/20">
              <Activity className="w-5 h-5 text-white animate-pulse" />
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-purple-100 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-md">
              Uptime
            </h1>
          </div>

          <p className="text-sm font-semibold text-purple-200/90 tracking-wide mb-8">
            Mphathisi Service Checker
          </p>
        </div>

        {/* Phase 3: Neatly Designed Circular Progress Ring */}
        <div
          className={`transition-all duration-700 transform flex flex-col items-center ${
            phase === 'progress' || progress > 20
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-90'
          }`}
        >
          {/* Glowing Circular Progress Ring */}
          <div className="relative w-36 h-36 flex items-center justify-center mb-6">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background Ring Track */}
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="text-white/10"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
              />
              {/* Animated Glowing Progress Ring */}
              <circle
                cx="72"
                cy="72"
                r={radius}
                stroke="url(#ring-gradient)"
                strokeWidth="9"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-150 ease-out drop-shadow-[0_0_15px_rgba(224,64,251,0.6)]"
              />
              <defs>
                <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E040FB" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner Percentage Number */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-extrabold text-white tracking-tight">
                {progress}%
              </span>
              <span className="text-[10px] text-fuchsia-300 font-semibold tracking-wider uppercase">
                {progress === 100 ? 'Ready' : 'Checking'}
              </span>
            </div>
          </div>

          {/* Dynamic Status Text */}
          <p className="text-xs text-slate-300 font-medium h-6 animate-pulse">
            {statusMessage}
          </p>
        </div>

      </div>
    </div>
  );
};
