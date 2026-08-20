import React, { useState } from 'react';
import { VoiceState, VoiceMessage, CalculatorState } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  Send,
} from 'lucide-react';

interface HeroVoiceBannerProps {
  voiceState: VoiceState;
  volumeLevel: number;
  currentTranscript: string;
  lastMessage: VoiceMessage | null;
  onStartListening: () => void;
  onStopListening: () => void;
  onStopSpeaking: () => void;
  onSendTextPrompt: (text: string) => void;
  calculatorState?: CalculatorState;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const HeroVoiceBanner: React.FC<HeroVoiceBannerProps> = ({
  voiceState,
  volumeLevel,
  currentTranscript,
  lastMessage,
  onStartListening,
  onStopListening,
  onStopSpeaking,
  onSendTextPrompt,
  isMuted,
  onToggleMute,
}) => {
  const [typedInput, setTypedInput] = useState('');
  const { language, t } = useLanguage();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typedInput.trim()) {
      onSendTextPrompt(typedInput.trim());
      setTypedInput('');
    }
  };

  const isMicActive = voiceState === 'listening';
  const isSpeaking = voiceState === 'speaking';
  const isProcessing = voiceState === 'processing';

  const localizedPrompts =
    language === 'tl'
      ? [
          'Ano ang pagkakaiba ng Grid-Tied at Hybrid solar packages?',
          'Paano gumagana ang Net Metering sa Meralco?',
          'Maaari ba akong mag-schedule ng libreng site visit sa Tagaytay?',
          'Paano gumagana ang Worry Free Build service ng Soltech?',
          'Anong sukat ng solar package ang angkop sa ₱10,000 na buwanang kuryente?',
          'Ipaliwanag kung paano nagpapalit ang PV cells ng sikat ng araw patungong AC power.',
        ]
      : [
          'What is the difference between Grid-Tied and Hybrid solar packages?',
          'How does Net Metering work with Soltech Industries?',
          'Can I schedule a free site visit in Tagaytay or nearby areas?',
          'How does Soltech’s Worry Free Build service work from start to finish?',
          'What solar package size do I need for a ₱10,000 monthly electric bill?',
          'Explain how PV cells and smart inverters convert sunlight to AC power.',
        ];

  return (
    <div
      id="hero-voice-interaction-console"
      className="relative max-w-4xl mx-auto rounded-3xl p-1 bg-gradient-to-b from-amber-500/30 via-emerald-500/20 to-slate-800/60 shadow-2xl shadow-emerald-500/5 transition-all"
    >
      <div className="bg-slate-950/90 rounded-[22px] p-6 sm:p-10 backdrop-blur-2xl border border-slate-800/80 relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-r from-emerald-500/10 via-amber-500/15 to-emerald-500/10 blur-2xl rounded-full pointer-events-none"></div>

        {/* Status Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center">
              <span
                className={`w-3 h-3 rounded-full ${
                  isMicActive
                    ? 'bg-rose-500 animate-ping'
                    : isSpeaking
                    ? 'bg-amber-400 animate-pulse'
                    : isProcessing
                    ? 'bg-cyan-400 animate-spin'
                    : 'bg-emerald-400'
                }`}
              ></span>
              <span
                className={`absolute w-2 h-2 rounded-full ${
                  isMicActive
                    ? 'bg-rose-500'
                    : isSpeaking
                    ? 'bg-amber-400'
                    : isProcessing
                    ? 'bg-cyan-400'
                    : 'bg-emerald-400'
                }`}
              ></span>
            </div>
            <div>
              <span className="font-heading font-bold text-sm text-white tracking-wide flex items-center space-x-1.5">
                <span>{t.voiceConsole.title}</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  {t.voiceConsole.geminiBadge}
                </span>
              </span>
              <span className="text-xs text-slate-400 block">
                {isMicActive
                  ? t.voiceConsole.statusListening
                  : isSpeaking
                  ? t.voiceConsole.statusSpeaking
                  : isProcessing
                  ? t.voiceConsole.statusProcessing
                  : t.voiceConsole.statusReady}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleMute}
              className={`p-2 rounded-xl border text-xs font-mono transition-colors ${
                isMuted
                  ? 'bg-rose-950/40 text-rose-300 border-rose-800 hover:bg-rose-900/50'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
              }`}
              title={isMuted ? t.voiceConsole.audioMuted : t.voiceConsole.audioUnmuted}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Central Voice Orb & Waveform Section */}
        <div className="flex flex-col items-center justify-center py-6 text-center relative z-10">
          {/* Glowing Animated Microphone Button */}
          <div className="relative group my-2">
            {/* Pulsing Outer Rings when Listening / Speaking */}
            {(isMicActive || isSpeaking) && (
              <>
                <div
                  className={`absolute inset-0 rounded-full animate-ping opacity-25 scale-150 ${
                    isMicActive ? 'bg-rose-500' : 'bg-amber-400'
                  }`}
                ></div>
                <div
                  className={`absolute inset-0 rounded-full animate-pulse opacity-40 scale-125 ${
                    isMicActive ? 'bg-rose-500' : 'bg-emerald-400'
                  }`}
                ></div>
              </>
            )}

            <button
              id="hero-mic-main-button"
              onClick={
                isMicActive
                  ? onStopListening
                  : isSpeaking
                  ? onStopSpeaking
                  : onStartListening
              }
              className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-2xl ${
                isMicActive
                  ? 'bg-rose-600 text-white shadow-rose-600/40 ring-4 ring-rose-500/40 scale-105'
                  : isSpeaking
                  ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-amber-500/40 ring-4 ring-amber-400/40'
                  : isProcessing
                  ? 'bg-slate-800 text-cyan-400 border-2 border-cyan-500 animate-pulse'
                  : 'bg-gradient-to-tr from-emerald-600 via-amber-500 to-amber-400 text-slate-950 shadow-amber-500/20 hover:scale-105 hover:shadow-amber-500/40'
              }`}
            >
              {isMicActive ? (
                <>
                  <Mic className="w-10 h-10 animate-bounce" />
                  <span className="text-[10px] font-mono font-bold mt-1 uppercase tracking-wider">
                    {t.voiceConsole.listening}
                  </span>
                </>
              ) : isSpeaking ? (
                <>
                  <Volume2 className="w-10 h-10 animate-pulse text-slate-950" />
                  <span className="text-[10px] font-mono font-bold mt-1 uppercase tracking-wider text-slate-950">
                    {t.voiceConsole.tapToStop}
                  </span>
                </>
              ) : isProcessing ? (
                <>
                  <Sparkles className="w-9 h-9 animate-spin text-cyan-400" />
                  <span className="text-[10px] font-mono font-bold mt-1 text-cyan-400">
                    {t.voiceConsole.thinking}
                  </span>
                </>
              ) : (
                <>
                  <Mic className="w-10 h-10 fill-slate-950" />
                  <span className="text-[10px] font-mono font-bold mt-1 tracking-wider text-slate-950 uppercase">
                    {t.voiceConsole.speakNow}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Voice Waveform Equalizer (Simulation & Audio-reactive) */}
          <div className="flex items-center justify-center space-x-1.5 my-4 h-8">
            {[14, 28, 45, 75, 95, 60, 35, 80, 100, 70, 40, 20, 55, 85, 30].map(
              (baseHeight, i) => {
                const isWaveActive = isMicActive || isSpeaking;
                const dynamicHeight = isWaveActive
                  ? Math.min(100, Math.max(15, (baseHeight * (volumeLevel || 40)) / 45))
                  : 12;

                return (
                  <div
                    key={i}
                    style={{ height: `${dynamicHeight}%` }}
                    className={`w-1 sm:w-1.5 rounded-full transition-all duration-75 ${
                      isMicActive
                        ? 'bg-rose-500'
                        : isSpeaking
                        ? 'bg-amber-400'
                        : 'bg-slate-800'
                    }`}
                  ></div>
                );
              }
            )}
          </div>

          {/* Live Transcript / Assistant Response Display */}
          <div className="w-full max-w-2xl min-h-[70px] flex items-center justify-center p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 my-2">
            {isMicActive ? (
              <p className="text-sm font-medium text-amber-300 italic animate-pulse">
                {currentTranscript || (language === 'tl' ? 'Nakikinig... Magsalita ng iyong tanong sa solar packages, net metering, o site visit...' : 'Listening... Speak your question about solar packages, net metering, or system design...')}
              </p>
            ) : lastMessage ? (
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                <span className="font-semibold text-emerald-400 font-mono text-xs mr-2">
                  SolVoice:
                </span>
                {lastMessage.content}
              </p>
            ) : (
              <p className="text-xs text-slate-400">
                {t.voiceConsole.defaultGreeting}
              </p>
            )}
          </div>
        </div>

        {/* Quick Voice Starter Prompt Chips */}
        <div className="mt-4 pt-4 border-t border-slate-800/80">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.voiceConsole.promptHelper}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {localizedPrompts.slice(0, 4).map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onSendTextPrompt(prompt)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900/90 hover:bg-amber-500/15 hover:border-amber-500/40 text-slate-300 hover:text-amber-300 border border-slate-800 transition-all text-left truncate max-w-full"
              >
                🎙️ "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Fallback */}
        <form onSubmit={handleFormSubmit} className="mt-4 flex items-center space-x-2">
          <input
            type="text"
            value={typedInput}
            onChange={(e) => setTypedInput(e.target.value)}
            placeholder={t.voiceConsole.typePlaceholder}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
          <button
            type="submit"
            disabled={!typedInput.trim() || isProcessing}
            className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
