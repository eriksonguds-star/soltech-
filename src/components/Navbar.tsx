import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { Sun, Mic, PhoneCall, CalendarCheck, Menu, X, Sparkles, MapPin, Globe } from 'lucide-react';
import { VoiceState } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenVoiceModal: () => void;
  onOpenProposalModal: () => void;
  voiceState: VoiceState;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenVoiceModal,
  onOpenProposalModal,
  voiceState,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.navbar.about, href: '#about' },
    { name: t.navbar.howItWorks, href: '#how-it-works' },
    { name: t.navbar.services, href: '#services' },
    { name: t.navbar.packages, href: '#packages' },
    { name: t.navbar.benefits, href: '#benefits' },
    { name: t.navbar.faq, href: '#faq' },
    { name: t.navbar.calculator, href: '#calculator' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      {/* Top micro-bar for quick contact, slogan, and language switcher */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-950 to-amber-950/80 border-b border-slate-900 px-4 sm:px-6 lg:px-8 py-1 text-[11px] font-mono text-slate-400 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1 text-emerald-400">
            <MapPin className="w-3 h-3" />
            <span>{t.navbar.servingBadge}</span>
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden md:inline text-amber-300/90 font-sans italic">
            "{t.navbar.slogan}"
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline text-amber-400 font-semibold">{t.navbar.freeVisitOffer}</span>
          
          {/* Top Quick Phone */}
          <a
            href={`tel:${COMPANY_INFO.hotline}`}
            className="flex items-center space-x-1 text-slate-200 hover:text-emerald-400 transition-colors font-bold"
          >
            <PhoneCall className="w-3 h-3 text-emerald-400" />
            <span>{t.navbar.callNow}</span>
          </a>

          {/* Micro Language Switcher for instant access */}
          <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setLanguage('en')}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                language === 'en'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="English"
            >
              🇺🇸 EN
            </button>
            <button
              onClick={() => setLanguage('tl')}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                language === 'tl'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Tagalog / Filipino"
            >
              🇵🇭 TL
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-slate-950 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Sun className="w-6 h-6 fill-slate-950" />
          </div>
          <div>
            <div className="flex items-baseline space-x-1">
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-white">
                SOLTECH
              </span>
              <span className="font-heading font-semibold text-lg sm:text-xl tracking-tight text-amber-400">
                INDUSTRIES
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase block -mt-1">
              Renewable Energy
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-5 xl:space-x-6 text-xs sm:text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-amber-400 transition-colors py-1 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center space-x-2.5">
          {/* Prominent Global Language Switcher Button in Navbar */}
          <div
            id="navbar-language-switcher"
            className="flex items-center bg-slate-900/90 border border-slate-800 p-1 rounded-xl shadow-inner"
            title={t.navbar.switchPrompt}
          >
            <button
              onClick={() => setLanguage('en')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🇺🇸</span>
              <span className="font-mono">EN</span>
            </button>
            <button
              onClick={() => setLanguage('tl')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                language === 'tl'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🇵🇭</span>
              <span className="font-mono">TL</span>
            </button>
          </div>

          {/* Prominent Voice Agent Trigger Button */}
          <button
            id="nav-voice-agent-btn"
            onClick={onOpenVoiceModal}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 border transition-all ${
              voiceState === 'listening'
                ? 'bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse'
                : voiceState === 'speaking'
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700 hover:border-amber-500/50'
            }`}
            title="Launch SolVoice AI Voice Interaction"
          >
            <Mic
              className={`w-3.5 h-3.5 ${
                voiceState === 'listening'
                  ? 'text-rose-400 animate-bounce'
                  : 'text-amber-400'
              }`}
            />
            <span className="hidden md:inline">{t.navbar.solVoiceButton}</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Live
            </span>
          </button>

          {/* Consultation RFP Button */}
          <button
            id="nav-proposal-btn"
            onClick={onOpenProposalModal}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 transition-all flex items-center space-x-1.5 shadow-md shadow-emerald-500/10 active:scale-95 whitespace-nowrap"
          >
            <CalendarCheck className="w-3.5 h-3.5 fill-slate-950" />
            <span>{t.navbar.freeSiteVisitButton}</span>
          </button>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex sm:hidden items-center space-x-2">
          {/* Mobile language switch quick button */}
          <button
            onClick={toggleLanguage}
            className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-amber-400 flex items-center space-x-1"
            title="Toggle English / Tagalog"
          >
            <span>{language === 'en' ? '🇺🇸 EN' : '🇵🇭 TL'}</span>
          </button>

          <button
            onClick={onOpenVoiceModal}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-amber-400"
          >
            <Mic className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          {/* Mobile Language Switcher Row */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs font-medium text-slate-300 flex items-center space-x-1.5">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{t.navbar.languageToggle}</span>
            </span>
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-400 bg-slate-950 border border-slate-800'
                }`}
              >
                🇺🇸 English
              </button>
              <button
                onClick={() => setLanguage('tl')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  language === 'tl'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 bg-slate-950 border border-slate-800'
                }`}
              >
                🇵🇭 Tagalog
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-slate-900 hover:text-amber-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-900 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProposalModal();
              }}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.navbar.freeSiteVisitButton}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
