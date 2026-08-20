import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { Sun, Target, Compass, Sparkles, CheckCircle2, MapPin, Mic } from 'lucide-react';

interface AboutVisionMissionProps {
  onAskAI: (prompt: string) => void;
}

export const AboutVisionMission: React.FC<AboutVisionMissionProps> = ({ onAskAI }) => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-80 h-80 bg-amber-500/10 blur-3xl rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.aboutSection.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          {t.aboutSection.heading}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-amber-400/90 font-medium italic">
          "{COMPANY_INFO.slogan}"
        </p>
      </div>

      {/* Main About Card with Slide-Inspired Hexagonal & Grid Accents */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Description (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.navbar.servingBadge}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
                {t.aboutSection.subheading}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.aboutSection.companyIntro}
              </p>
            </div>

            {/* Core Pillars Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Residential, Commercial & Industrial</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>System Design & 3D Simulation</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Worry-Free Turnkey Installation</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Lifecycle Maintenance & Net Metering</span>
              </div>
            </div>

            {/* Quick Voice Trigger */}
            <div className="pt-2">
              <button
                onClick={() => onAskAI(t.aboutSection.askAiVisionPrompt)}
                className="flex items-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all group"
              >
                <Mic className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>{t.aboutSection.askAiButton}</span>
              </button>
            </div>
          </div>

          {/* Right Visual Badge (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 to-slate-900 rounded-2xl p-6 sm:p-8 border border-emerald-500/20 flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Hexagonal Graphic Motif */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
                <Sun className="w-9 h-9 fill-slate-950" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-2xl text-white tracking-tight block">
                  SOLTECH
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                  INDUSTRIES
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Official Portal:</span>
                <a
                  href={`https://${COMPANY_INFO.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-400 hover:underline font-mono"
                >
                  {COMPANY_INFO.website}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Direct Inquiries:</span>
                <a href={`tel:${COMPANY_INFO.hotline}`} className="text-emerald-400 font-mono font-bold">
                  {COMPANY_INFO.hotline}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Consultation:</span>
                <span className="text-white font-semibold bg-amber-500/20 px-2 py-0.5 rounded text-xs text-amber-300">
                  {COMPANY_INFO.offer}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission Double Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Our Vision Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/40 rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between group hover:border-emerald-400 transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full pointer-events-none"></div>

          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                  Guiding Principle
                </span>
                <h3 className="font-heading text-2xl font-bold text-white">{t.aboutSection.visionTitle}</h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic border-l-2 border-emerald-500 pl-4 my-6">
              "{t.aboutSection.visionText}"
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Clean Energy For Everyone</span>
            <span className="font-mono text-emerald-400">Planet Protection</span>
          </div>
        </div>

        {/* Our Mission Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/40 rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between group hover:border-amber-400 transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none"></div>

          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                  Strategic Purpose
                </span>
                <h3 className="font-heading text-2xl font-bold text-white">{t.aboutSection.missionTitle}</h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic border-l-2 border-amber-500 pl-4 my-6">
              "{t.aboutSection.missionText}"
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Technology • Education • Service</span>
            <span className="font-mono text-amber-400">Carbon Reduction</span>
          </div>
        </div>
      </div>
    </section>
  );
};
