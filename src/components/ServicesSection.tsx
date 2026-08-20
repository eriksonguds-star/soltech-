import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, Hammer, BatteryCharging, Wrench, CheckCircle2, ArrowRight, Mic, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onAskAI: (prompt: string) => void;
  onOpenProposalModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onAskAI, onOpenProposalModal }) => {
  const { t } = useLanguage();

  const getServiceIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Compass className="w-6 h-6 text-amber-400" />;
      case '02':
        return <Hammer className="w-6 h-6 text-emerald-400" />;
      case '03':
        return <BatteryCharging className="w-6 h-6 text-cyan-400" />;
      default:
        return <Wrench className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.servicesSection.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          {t.servicesSection.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {t.servicesSection.subheading}
        </p>
      </div>

      {/* 4 Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {t.servicesSection.items.map((service) => (
          <div
            key={service.number}
            className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-3xl p-8 sm:p-10 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/5 flex flex-col justify-between group"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getServiceIcon(service.number)}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                      {t.servicesSection.serviceLabel} {service.number}
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <span className="text-3xl font-black font-mono text-slate-800 group-hover:text-slate-700 transition-colors">
                  {service.number}
                </span>
              </div>

              <p className="text-xs font-medium text-amber-400/90 mb-3">
                {service.tagline}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Feature Points */}
              <div className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800/80 mb-6 space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  {t.servicesSection.deliverablesLabel}
                </div>
                {service.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
              <button
                onClick={() => onAskAI(service.suggestedPrompt)}
                className="flex items-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all group/btn"
              >
                <Mic className="w-3.5 h-3.5 text-emerald-400 group-hover/btn:scale-110" />
                <span>{t.servicesSection.askAiPrompt}</span>
              </button>

              <button
                onClick={onOpenProposalModal}
                className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 font-medium transition-colors"
              >
                <span>{t.servicesSection.bookVisit}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
