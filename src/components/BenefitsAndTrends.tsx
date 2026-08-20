import React from 'react';
import { SOLAR_BENEFITS, SOLAR_CHALLENGES, GLOBAL_TRENDS, WHY_CHOOSE_US } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import {
  DollarSign,
  Leaf,
  ShieldCheck,
  TrendingUp,
  Globe2,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Award,
  Sparkles,
  ArrowRight,
  Mic
} from 'lucide-react';

interface BenefitsAndTrendsProps {
  onAskAI: (prompt: string) => void;
  onOpenProposalModal: () => void;
}

export const BenefitsAndTrends: React.FC<BenefitsAndTrendsProps> = ({ onAskAI, onOpenProposalModal }) => {
  const { language, t } = useLanguage();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Cost Savings':
        return <DollarSign className="w-5 h-5 text-emerald-400" />;
      case 'Environmental Impact':
        return <Leaf className="w-5 h-5 text-emerald-400" />;
      case 'Energy Independence':
        return <ShieldCheck className="w-5 h-5 text-cyan-400" />;
      default:
        return <TrendingUp className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24 relative">
      {/* 1. Benefits of Solar Energy */}
      <div>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.benefitsSection.badge}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            {t.benefitsSection.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            {t.benefitsSection.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLAR_BENEFITS.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getCategoryIcon(benefit.category)}
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold block mb-1">
                  {benefit.category}
                </span>
                <h3 className="font-heading font-bold text-lg text-white mb-4">
                  {benefit.title}
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {benefit.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start space-x-2">
                      <span className="text-emerald-400 font-bold mt-0.5">•</span>
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Overcoming Solar Adoption Challenges */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-4 uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{t.benefitsSection.challengesBadge}</span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {t.benefitsSection.challengesHeading}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            {t.benefitsSection.challengesSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SOLAR_CHALLENGES.map((ch, idx) => (
            <div
              key={idx}
              className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-base text-white flex items-center space-x-2">
                  <span className="text-amber-400 font-mono text-xs">0{idx + 1}.</span>
                  <span>{ch.title}</span>
                </h4>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-300">{language === 'tl' ? 'Hamon sa Industriya:' : 'Industry Challenge:'}</strong> {ch.problem}
              </p>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-start space-x-2">
                <Lightbulb className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block text-white">{language === 'tl' ? 'Solusyon ng Soltech:' : 'Soltech Engineering Solution:'}</strong>
                  <span>{ch.soltechSolution}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Global Trends & The Future of Solar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Globe2 className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
              Market Acceleration
            </span>
            <h3 className="font-heading font-bold text-2xl text-white">
              {t.benefitsSection.globalTrendsTitle}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {GLOBAL_TRENDS.recordGrowth}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {GLOBAL_TRENDS.ieaProjection}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-800 text-xs font-mono text-cyan-300">
            IEA Benchmark: Record +30% YoY Growth (&gt;2,000 TWh)
          </div>
        </div>

        <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/30 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold block">
              Long-Term Outlook
            </span>
            <h3 className="font-heading font-bold text-2xl text-white">
              {t.benefitsSection.futureSolarTitle}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {GLOBAL_TRENDS.futureProjection}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {language === 'tl'
                ? 'Habang sumusulong ang mundo tungo sa malinis na enerhiya, ang industriya ng solar ay may mahalagang papel sa pagtugon sa tumataas na demand ng kuryente at pagbawas sa carbon emissions.'
                : 'As the world moves towards a sustainable energy future, the solar industry plays a crucial role in meeting rising electricity demand and reducing carbon emissions worldwide.'}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-800 text-xs font-mono text-amber-300">
            64% of all non-hydropower renewable capacity by 2032
          </div>
        </div>
      </div>

      {/* 4. Why Choose Soltech Industries */}
      <div className="bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 border border-emerald-500/40 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-mono border border-emerald-500/30 mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>{t.benefitsSection.provenExcellence}</span>
            </div>
            <h3 className="font-heading font-black text-3xl sm:text-4xl text-white">
              {t.benefitsSection.whyChooseHeading}
            </h3>
          </div>

          <button
            onClick={() =>
              onAskAI(
                language === 'tl'
                  ? 'Bakit dapat kong piliin ang Soltech Industries para sa solar installation sa Pilipinas?'
                  : 'Why should I choose Soltech Industries over other solar installers in the Philippines?'
              )
            }
            className="self-start md:self-auto flex items-center space-x-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all"
          >
            <Mic className="w-4 h-4 text-emerald-400" />
            <span>{t.benefitsSection.askAiWhySoltech}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800/90 space-y-2 hover:border-emerald-500/30 transition-all"
            >
              <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* Consultation Highlight Box */}
          <div className="bg-gradient-to-br from-amber-500/20 to-slate-950 p-6 rounded-2xl border border-amber-500/40 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-mono text-amber-300 uppercase tracking-wider font-bold block mb-1">
                {t.benefitsSection.getStartedTitle}
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {t.benefitsSection.getStartedDesc}
              </p>
            </div>

            <button
              onClick={onOpenProposalModal}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow"
            >
              <span>{t.benefitsSection.scheduleFreeVisit}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
