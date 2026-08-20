import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroVoiceBanner } from './components/HeroVoiceBanner';
import { AboutVisionMission } from './components/AboutVisionMission';
import { HowSolarWorks } from './components/HowSolarWorks';
import { ServicesSection } from './components/ServicesSection';
import { SystemPackages } from './components/SystemPackages';
import { BenefitsAndTrends } from './components/BenefitsAndTrends';
import { FaqSection } from './components/FaqSection';
import { RoiCalculator } from './components/RoiCalculator';
import { GridSimulator } from './components/GridSimulator';
import { VoiceAgentModal } from './components/VoiceAgentModal';
import { VoiceAgentDock } from './components/VoiceAgentDock';
import { ProposalModal } from './components/ProposalModal';
import { Footer } from './components/Footer';
import { VoiceState, VoiceMessage, CalculatorState } from './types';
import { COMPANY_INFO } from './data/mockData';
import { voiceService } from './utils/voiceService';
import { useLanguage } from './context/LanguageContext';
import {
  Sun,
  PhoneCall,
  ArrowUpRight,
} from 'lucide-react';

export default function App() {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [volumeLevel, setVolumeLevel] = useState<number>(0);
  const [currentTranscript, setCurrentTranscript] = useState<string>('');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isProposalModalOpen, setIsProposalModalOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { language, t } = useLanguage();

  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Welcome to Soltech Industries! As our motto says, "the future is as bright as the sun." I am SolVoice, your AI Solar Advisor. Speak to me by clicking the microphone or ask any questions about our Grid-Tied and Hybrid solar packages, Net Metering savings, or our Worry Free Build service!`,
      timestamp: Date.now(),
    },
  ]);

  // Sync language with voice service
  useEffect(() => {
    voiceService.setLanguage(language);
  }, [language]);

  // Centralized Solar Calculator State
  const [calculatorState, setCalculatorState] = useState<CalculatorState>({
    facilityType: 'Heavy Manufacturing',
    monthlyConsumptionKwh: 12000,
    peakDemandKw: 45,
    gridTariffKwh: 0.22,
    availableRoofSqFt: 3500,
    includeBattery: true,
    batteryCapacityHours: 4,
    sunHoursPerDay: 5.2,
  });

  // Setup Voice Service Callbacks
  useEffect(() => {
    voiceService.onStateChange = (state) => {
      setVoiceState(state);
    };

    voiceService.onVolumeChange = (vol) => {
      setVolumeLevel(vol);
    };

    voiceService.onTranscriptChange = (text, isFinal) => {
      setCurrentTranscript(text);
      if (isFinal) {
        handleSendMessage(text);
        setCurrentTranscript('');
      }
    };

    voiceService.onError = (err) => {
      setErrorMessage(err);
      setTimeout(() => setErrorMessage(null), 5000);
    };
  }, [messages, calculatorState, isMuted]);

  const handleStartListening = async () => {
    setErrorMessage(null);
    setCurrentTranscript('');
    await voiceService.startListening();
  };

  const handleStopListening = () => {
    voiceService.stopListening();
    if (currentTranscript.trim()) {
      handleSendMessage(currentTranscript.trim());
      setCurrentTranscript('');
    }
  };

  const handleStopSpeaking = () => {
    voiceService.stopSpeaking();
  };

  const handleToggleMute = () => {
    if (!isMuted) {
      voiceService.stopSpeaking();
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMessage: VoiceMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setVoiceState('processing');

    try {
      const response = await voiceService.queryAI(userText, messages, calculatorState);

      const aiMessage: VoiceMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response.text,
        timestamp: Date.now(),
        action: response.action,
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (!isMuted) {
        voiceService.speak(response.text);
      } else {
        setVoiceState('idle');
      }
    } catch (e) {
      console.error('Error handling message:', e);
      setVoiceState('idle');
    }
  };

  const handleOpenVoiceModalWithPrompt = (promptText?: string) => {
    setIsVoiceModalOpen(true);
    if (promptText) {
      handleSendMessage(promptText);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content:
          language === 'tl'
            ? 'Na-reset na ang session. Paano makakatulong ang SolVoice sa iyong paglipat sa solar energy ngayon?'
            : 'Session reset. How can SolVoice assist your solar transition today?',
        timestamp: Date.now(),
      },
    ]);
  };

  const handleUpdateCalculatorState = (updates: Partial<CalculatorState>) => {
    setCalculatorState((prev) => ({ ...prev, ...updates }));
  };

  const lastAssistantMessage =
    [...messages].reverse().find((m) => m.role === 'assistant') || null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950 relative overflow-x-hidden font-sans">
      {/* Background Solar Photon Grid and Radial Ambient Glows */}
      <div className="fixed inset-0 bg-grid-pattern opacity-50 pointer-events-none z-0"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[750px] bg-radial-glow pointer-events-none z-0"></div>

      {/* Floating Error Notification */}
      {errorMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-rose-950/90 border border-rose-500/50 text-rose-200 px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-md text-sm font-medium flex items-center space-x-3 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-rose-400"></span>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenVoiceModal={() => handleOpenVoiceModalWithPrompt()}
        onOpenProposalModal={() => setIsProposalModalOpen(true)}
        voiceState={voiceState}
      />

      {/* Main Page Content */}
      <main className="relative z-10 pt-36 sm:pt-44 pb-20">
        {/* Hero Section with Embedded Prominent Voice Interaction Console */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Slogan Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-6 uppercase tracking-wider shadow-sm shadow-emerald-500/10">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>{COMPANY_INFO.slogan}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.08] max-w-5xl mx-auto">
            {t.hero.mainHeadlineStart}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500">
              {t.hero.mainHeadlineHighlight}
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            {t.hero.subheadline}
          </p>

          {/* Quick Metrics Bar from Presentation */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto my-10 text-left">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block">{t.hero.metricSystemTypes}</span>
              <span className="font-heading font-extrabold text-xl sm:text-2xl text-white">{t.hero.metricSystemTypesVal}</span>
              <span className="text-[11px] text-emerald-400 block mt-0.5">{t.hero.metricSystemTypesSub}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block">{t.hero.metricLifespan}</span>
              <span className="font-heading font-extrabold text-xl sm:text-2xl text-amber-400">{t.hero.metricLifespanVal}</span>
              <span className="text-[11px] text-slate-400 block mt-0.5">{t.hero.metricLifespanSub}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block">{t.hero.metricTurnkey}</span>
              <span className="font-heading font-extrabold text-xl sm:text-2xl text-cyan-400">{t.hero.metricTurnkeyVal}</span>
              <span className="text-[11px] text-slate-400 block mt-0.5">{t.hero.metricTurnkeySub}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block">{t.hero.metricOffer}</span>
              <span className="font-heading font-extrabold text-lg sm:text-xl text-emerald-400">{t.hero.metricOfferVal}</span>
              <span className="text-[11px] text-slate-400 block mt-0.5">{t.hero.metricOfferSub}</span>
            </div>
          </div>

          {/* THE PROMINENT INTEGRATED VOICE INTERACTION BUTTON & CONSOLE */}
          <div className="my-10">
            <HeroVoiceBanner
              voiceState={voiceState}
              volumeLevel={volumeLevel}
              currentTranscript={currentTranscript}
              lastMessage={lastAssistantMessage}
              onStartListening={handleStartListening}
              onStopListening={handleStopListening}
              onStopSpeaking={handleStopSpeaking}
              onSendTextPrompt={handleSendMessage}
              calculatorState={calculatorState}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          </div>
        </section>

        {/* 1. About Us, Vision & Mission (From Page 2 & 3 of Brochure) */}
        <AboutVisionMission onAskAI={handleOpenVoiceModalWithPrompt} />

        {/* 2. How Solar Energy Works (From Page 4 & 5 of Brochure) */}
        <HowSolarWorks onAskAI={handleOpenVoiceModalWithPrompt} />

        {/* 3. 4 Core Services (From Page 10 of Brochure) */}
        <ServicesSection
          onAskAI={handleOpenVoiceModalWithPrompt}
          onOpenProposalModal={() => setIsProposalModalOpen(true)}
        />

        {/* 4. SOLTEC Solar Energy Packages (From Page 11 of Brochure) */}
        <SystemPackages
          onAskAI={handleOpenVoiceModalWithPrompt}
          onOpenProposalModal={() => setIsProposalModalOpen(true)}
        />

        {/* 5. Benefits, Adoption Challenges & Global Trends (From Pages 6, 7, 8, 9 of Brochure) */}
        <BenefitsAndTrends
          onAskAI={handleOpenVoiceModalWithPrompt}
          onOpenProposalModal={() => setIsProposalModalOpen(true)}
        />

        {/* 6. Frequently Asked Questions (Accordion Style) */}
        <FaqSection
          onAskAI={handleOpenVoiceModalWithPrompt}
          onOpenProposalModal={() => setIsProposalModalOpen(true)}
        />

        {/* 7. Interactive Solar Savings & Sizing Calculator */}
        <RoiCalculator
          calculatorState={calculatorState}
          onUpdateCalculatorState={handleUpdateCalculatorState}
          onAskAIToAudit={handleOpenVoiceModalWithPrompt}
          onOpenProposalModal={() => setIsProposalModalOpen(true)}
        />

        {/* 8. Live 24-Hour Grid & Battery Telemetry Simulator */}
        <GridSimulator />

        {/* Bottom CTA Banner (Slide 11 & 12 Contact Integration) */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-amber-600 rounded-3xl p-8 sm:p-14 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emerald-500/20">
            <div className="space-y-3 max-w-2xl text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-950 font-bold bg-white/30 px-3 py-1 rounded-full">
                {COMPANY_INFO.offer}
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl text-slate-950 tracking-tight">
                {t.ctaBanner.heading}
              </h3>
              <p className="text-base text-slate-900 font-medium leading-relaxed">
                {t.ctaBanner.subheading}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href={`tel:${COMPANY_INFO.hotline}`}
                className="w-full sm:w-auto bg-slate-950 hover:bg-slate-900 text-white font-bold px-6 py-4 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2 shadow-xl"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Call {COMPANY_INFO.hotline}</span>
              </a>

              <button
                onClick={() => setIsProposalModalOpen(true)}
                className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-950 font-bold px-6 py-4 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2 shadow"
              >
                <span>{t.ctaBanner.scheduleBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Persistent Voice Agent Dock */}
      <VoiceAgentDock
        onOpenModal={() => setIsVoiceModalOpen(true)}
        voiceState={voiceState}
        onQuickToggleListening={() => {
          if (voiceState === 'listening') {
            handleStopListening();
          } else if (voiceState === 'speaking') {
            handleStopSpeaking();
          } else {
            handleStartListening();
          }
        }}
      />

      {/* Full Voice Conversation Modal */}
      <VoiceAgentModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        voiceState={voiceState}
        volumeLevel={volumeLevel}
        currentTranscript={currentTranscript}
        messages={messages}
        onStartListening={handleStartListening}
        onStopListening={handleStopListening}
        onStopSpeaking={handleStopSpeaking}
        onSendMessage={handleSendMessage}
        onClearHistory={handleClearHistory}
        calculatorState={calculatorState}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Free Site Visit & Consultation Modal */}
      <ProposalModal
        isOpen={isProposalModalOpen}
        onClose={() => setIsProposalModalOpen(false)}
        calculatorState={calculatorState}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
