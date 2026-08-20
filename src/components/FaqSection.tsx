import React, { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  Mic,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

interface FaqSectionProps {
  onAskAI: (prompt: string) => void;
  onOpenProposalModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onAskAI, onOpenProposalModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const { language, t } = useLanguage();

  const faqs = t.faqSection.faqs;

  const categories =
    language === 'tl'
      ? ['Lahat', 'Installation', 'Maintenance', 'Incentives', 'General']
      : ['All', 'Installation', 'Maintenance', 'Incentives', 'General'];

  const filteredFaqs =
    activeCategory === 'All' || activeCategory === 'Lahat'
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 relative">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{t.faqSection.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          {t.faqSection.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {t.faqSection.subheading}
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat === 'All' || cat === 'Lahat' ? t.faqSection.allCategory : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="max-w-4xl mx-auto space-y-4 relative">
        {filteredFaqs.map((faq) => {
          const isOpen = expandedId === faq.id;

          return (
            <div
              key={faq.id}
              className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900 border-emerald-500/50 shadow-xl shadow-emerald-500/5'
                  : 'bg-slate-950/70 border-slate-800/80 hover:bg-slate-900/50 hover:border-slate-700'
              }`}
            >
              {/* Accordion Header Button */}
              <button
                onClick={() => toggleAccordion(faq.id)}
                className="w-full p-6 sm:p-7 text-left flex items-start justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 mt-0.5 ${
                      faq.category === 'Installation'
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : faq.category === 'Incentives'
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : faq.category === 'Maintenance'
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                        : 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {faq.category}
                  </span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white leading-snug">
                    {faq.question}
                  </h3>
                </div>

                <div
                  className={`w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'text-slate-400'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Accordion Collapsible Body */}
              {isOpen && (
                <div className="px-6 sm:px-7 pb-7 pt-1 border-t border-slate-800/60 animate-fadeIn space-y-4">
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>

                  {/* Highlight Bullets */}
                  {faq.highlights && (
                    <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800/80 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {t.faqSection.keyTakeaways}
                      </div>
                      {faq.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Voice Interaction CTA inside FAQ */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => onAskAI(faq.suggestedPrompt)}
                      className="flex items-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all group"
                      title="Have SolVoice AI explain this answer out loud"
                    >
                      <Mic className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                      <span>{t.faqSection.askAiFaqBtn}</span>
                    </button>

                    <button
                      onClick={onOpenProposalModal}
                      className="text-xs text-amber-400 hover:text-amber-300 font-mono font-semibold transition-colors"
                    >
                      {t.faqSection.requestFreeSiteSurvey}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions banner */}
      <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="space-y-1">
          <h4 className="font-heading font-bold text-lg text-white">
            {t.faqSection.haveQuestionTitle}
          </h4>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.faqSection.haveQuestionDesc}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() =>
              onAskAI(
                language === 'tl'
                  ? 'Maaari ba akong magtanong ng pasadyang tanong tungkol sa solar installation para sa aking ari-arian?'
                  : 'Can I ask a custom question about solar installation for my property?'
              )
            }
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors"
          >
            <Mic className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.faqSection.speakWithAiBtn}</span>
          </button>

          <a
            href={`tel:${COMPANY_INFO.hotline}`}
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{COMPANY_INFO.hotline}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
