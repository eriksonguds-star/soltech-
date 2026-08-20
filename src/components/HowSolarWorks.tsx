import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sun, Zap, Cpu, BatteryCharging, CheckCircle2, Mic, Layers } from 'lucide-react';

interface HowSolarWorksProps {
  onAskAI: (prompt: string) => void;
}

export const HowSolarWorks: React.FC<HowSolarWorksProps> = ({ onAskAI }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedSystemType, setSelectedSystemType] = useState<'grid-tied' | 'hybrid' | 'off-grid'>('grid-tied');
  const { language, t } = useLanguage();

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sun className="w-6 h-6 text-amber-400" />;
      case 1:
        return <Zap className="w-6 h-6 text-emerald-400" />;
      case 2:
        return <Cpu className="w-6 h-6 text-cyan-400" />;
      default:
        return <BatteryCharging className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>{t.howItWorksSection.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          {t.howItWorksSection.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {t.howItWorksSection.subheading}
        </p>
      </div>

      {/* 4-Step Interactive Process Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {t.howItWorksSection.steps.map((step, idx) => (
          <div
            key={step.stepNumber}
            onClick={() => setActiveStep(idx)}
            className={`rounded-3xl p-6 sm:p-7 border transition-all cursor-pointer flex flex-col justify-between ${
              activeStep === idx
                ? 'bg-slate-900 border-amber-500/60 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/40'
                : 'bg-slate-950/70 border-slate-800/80 hover:bg-slate-900/60 hover:border-slate-700'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {getStepIcon(idx)}
                </div>
                <span className="text-2xl font-black font-mono text-slate-700">
                  {step.stepNumber}
                </span>
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-amber-400/90 font-semibold block mb-1">
                {step.subtitle}
              </span>
              <h3 className="font-heading font-bold text-lg text-white mb-3">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                {step.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400 flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{step.keyFact}</span>
            </div>
          </div>
        ))}
      </div>

      {/* System Types Comparison */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              {t.howItWorksSection.systemsSubtitle}
            </span>
            <h3 className="font-heading font-bold text-2xl text-white mt-1">
              {t.howItWorksSection.systemsTitle}
            </h3>
          </div>

          {/* Selector Tabs */}
          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setSelectedSystemType('grid-tied')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedSystemType === 'grid-tied'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {language === 'tl' ? 'Grid-Tied System' : 'Grid-Tied System'}
            </button>
            <button
              onClick={() => setSelectedSystemType('hybrid')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedSystemType === 'hybrid'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {language === 'tl' ? 'Hybrid System' : 'Hybrid System'}
            </button>
            <button
              onClick={() => setSelectedSystemType('off-grid')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedSystemType === 'off-grid'
                  ? 'bg-indigo-500 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {language === 'tl' ? 'Off-Grid System' : 'Off-Grid System'}
            </button>
          </div>
        </div>

        {/* Content based on selection */}
        {selectedSystemType === 'grid-tied' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                <span>01. {t.howItWorksSection.gridTiedTitle}</span>
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white">
                {language === 'tl' ? 'Direktang Koneksyon sa Utility Grid na may Net Metering' : 'Direct Utility Interconnection with Net Metering'}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.howItWorksSection.gridTiedDesc}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {language === 'tl' ? 'Mga Pangunahing Bahagi:' : 'Key System Components:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Tier-1 Monocrystalline Solar Panels
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Grid-Tied Smart Inverter (DC to AC)
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Bi-Directional Net Metering Meter
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Complete AC/DC Protection Box
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">{language === 'tl' ? 'PINAKAMAGANDANG GAMIT:' : 'BEST APPLICATION:'}</span>
                <span className="text-xs font-mono text-amber-400 font-bold">{language === 'tl' ? 'Pinakamalaking Tipid sa Bill' : 'Max Bill Reduction'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {language === 'tl'
                  ? 'Perpekto para sa mga bahay, commercial offices, at warehouses na may malaking konsumo sa araw at nais ang pinakamabilis na balik ng puhunan.'
                  : 'Ideal for residential homes, commercial offices, and industrial warehouses with high daytime electricity consumption seeking the fastest financial payback.'}
              </p>
              <button
                onClick={() =>
                  onAskAI(
                    language === 'tl'
                      ? 'Ipaliwanag kung paano gumagana ang Grid-Tied solar system sa Pilipinas at gaano kalaki ang matitipid sa kuryente gamit ang Net Metering.'
                      : 'Explain how a Grid-Tied solar system works with Net Metering in the Philippines, and how much it can reduce electricity bills.'
                  )
                }
                className="w-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 p-3 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
              >
                <Mic className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'tl' ? 'Tanungin si SolVoice sa Grid-Tied' : 'Ask SolVoice about Grid-Tied Sizing'}</span>
              </button>
            </div>
          </div>
        )}

        {selectedSystemType === 'hybrid' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <span>02. {t.howItWorksSection.hybridTitle}</span>
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white">
                {language === 'tl' ? 'Pinagsamang Solar Power at Smart Battery Storage' : 'Integrated Solar Generation + Smart Battery Energy Storage'}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.howItWorksSection.hybridDesc}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {language === 'tl' ? 'Mga Pangunahing Bahagi:' : 'Key System Components:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • High-Density Photovoltaic Panels
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Multi-Mode Hybrid Smart Inverter
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • High-Cycle Lithium (LFP) Battery Bank
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Automatic Transfer Switch (ATS)
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-emerald-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">{language === 'tl' ? 'PINAKAMAGANDANG GAMIT:' : 'BEST APPLICATION:'}</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">{language === 'tl' ? 'Proteksyon sa Brownout 24/7' : '24/7 Power Resilience'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {language === 'tl'
                  ? 'Perpekto para sa mga bahay o negosyo na kailangan ng tuluy-tuloy na kuryente para sa mga kagamitang medikal, freezer, server, at mga lugar na madalas mag-brownout.'
                  : 'Perfect for properties requiring uninterrupted electricity for medical equipment, cold chain refrigeration, servers, or areas prone to seasonal power interruptions.'}
              </p>
              <button
                onClick={() =>
                  onAskAI(
                    language === 'tl'
                      ? 'Ano ang mga bentahe ng Soltech Hybrid Solar System na may baterya kung ikukumpara sa ordinaryong grid-tied setup?'
                      : 'What are the advantages of a Soltech Hybrid Solar System with battery storage compared to standard grid-tied setups?'
                  )
                }
                className="w-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 p-3 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
              >
                <Mic className="w-3.5 h-3.5 text-emerald-400" />
                <span>{language === 'tl' ? 'Tanungin si SolVoice sa Hybrid' : 'Ask SolVoice about Hybrid Packages'}</span>
              </button>
            </div>
          </div>
        )}

        {selectedSystemType === 'off-grid' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                <span>03. {t.howItWorksSection.offGridTitle}</span>
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white">
                {language === 'tl' ? '100% Nagsasarili at Malinis na Enerhiya' : '100% Self-Sustaining Energy Independence'}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.howItWorksSection.offGridDesc}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {language === 'tl' ? 'Mga Pangunahing Bahagi:' : 'Key System Components:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Solar PV Array Sized for Autonomy
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Heavy-Duty Off-Grid Inverter/Charger
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Deep-Cycle High Capacity Battery Rack
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    • Generator Auto-Start Controller
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-indigo-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">{language === 'tl' ? 'PINAKAMAGANDANG GAMIT:' : 'BEST APPLICATION:'}</span>
                <span className="text-xs font-mono text-indigo-400 font-bold">{language === 'tl' ? 'Mga Isla at Liblib na Lugar' : 'Remote & Island Sites'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {language === 'tl'
                  ? 'Perpekto para sa mga eco-resort, bukid, telecom tower, at mga lugar na malayo sa linya ng kuryente.'
                  : 'Ideal for farm resorts, eco-lodges, telecommunication towers, and properties where utility grid extension is impractical or costly.'}
              </p>
              <button
                onClick={() =>
                  onAskAI(
                    language === 'tl'
                      ? 'Paano idinidisenyo ng Soltech ang Off-Grid solar system para sa mga bukid at isla na may tamang sukat ng baterya?'
                      : 'How does Soltech design an Off-Grid solar system for remote farms and island locations with battery sizing?'
                  )
                }
                className="w-full bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/40 p-3 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
              >
                <Mic className="w-3.5 h-3.5 text-indigo-400" />
                <span>{language === 'tl' ? 'Tanungin si SolVoice sa Off-Grid' : 'Ask SolVoice about Off-Grid Sizing'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
