import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import {
  Zap,
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  ArrowRight,
  Mic,
  CalendarCheck
} from 'lucide-react';

interface SystemPackagesProps {
  onAskAI: (prompt: string) => void;
  onOpenProposalModal: () => void;
}

export const SystemPackages: React.FC<SystemPackagesProps> = ({ onAskAI, onOpenProposalModal }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'grid-tied' | 'hybrid'>('all');
  const { language, t } = useLanguage();

  const filteredPackages = t.packagesSection.packages.filter((pkg) => {
    if (activeTab === 'grid-tied' && pkg.type !== 'Grid-Tied') return false;
    if (activeTab === 'hybrid' && pkg.type !== 'Hybrid') return false;
    return true;
  });

  return (
    <section id="packages" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Zap className="w-3.5 h-3.5" />
          <span>{t.packagesSection.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          {t.packagesSection.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {t.packagesSection.subheading}
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {t.packagesSection.tabAll}
          </button>
          <button
            onClick={() => setActiveTab('grid-tied')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'grid-tied'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {t.packagesSection.tabGridTied}
          </button>
          <button
            onClick={() => setActiveTab('hybrid')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'hybrid'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {t.packagesSection.tabHybrid}
          </button>
        </div>
      </div>

      {/* Package Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filteredPackages.map((pkg, idx) => (
          <div
            key={idx}
            className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between group relative"
          >
            <div>
              {/* Top Type & Capacity Badges */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                    pkg.type === 'Hybrid'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {pkg.type}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {pkg.recommendedRoofArea}
                </span>
              </div>

              <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2">
                {pkg.capacity}
              </h3>

              <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800/80 mb-5 space-y-2">
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    {t.packagesSection.targetApp}
                  </span>
                  <p className="text-xs text-slate-200 font-medium">
                    {pkg.bestFor}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-900">
                  <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block">
                    {t.packagesSection.expectedBenefit}
                  </span>
                  <p className="text-xs text-emerald-300 font-medium">
                    {pkg.monthlySavingsEstimate}
                  </p>
                </div>
              </div>

              {/* Component Inclusions */}
              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  {t.packagesSection.hardwareIncluded}
                </div>
                {pkg.keyComponents.map((comp, cIdx) => (
                  <div key={cIdx} className="flex items-start space-x-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions & Quote Request */}
            <div className="pt-5 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.packagesSection.freeSurveyBadge}</span>
                <span className="text-emerald-400 font-mono font-semibold">{t.packagesSection.warrantyBadge}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    onAskAI(
                      language === 'tl'
                        ? `Sabihin sa akin ang detalye ng Soltech ${pkg.capacity} ${pkg.type} package sa Tagalog, anong mga appliances ang kayang paandarin, at paano kumuha ng libreng site survey.`
                        : `Tell me more about the Soltech ${pkg.capacity} ${pkg.type} package, what appliances it can power, and how to get an updated custom quote.`
                    )
                  }
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Mic className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.packagesSection.askAiBtn}</span>
                </button>

                <button
                  onClick={onOpenProposalModal}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 p-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 shadow transition-all"
                >
                  <span>{t.packagesSection.getQuoteBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inquiry Callout Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/50 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-3 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-mono border border-emerald-500/30">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>{t.packagesSection.calloutBadge}</span>
          </div>
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
            {t.packagesSection.calloutHeading}
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {t.packagesSection.calloutText}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href={`tel:${COMPANY_INFO.hotline}`}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
          >
            <PhoneCall className="w-4 h-4 fill-slate-950" />
            <span>{t.packagesSection.callNowBtn}</span>
          </a>

          <button
            onClick={onOpenProposalModal}
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3.5 rounded-2xl text-sm border border-slate-700 transition-all flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>{t.packagesSection.bookVisitBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
