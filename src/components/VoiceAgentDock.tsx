import React from 'react';
import { Mic, Volume2, Maximize2 } from 'lucide-react';
import { VoiceState } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface VoiceAgentDockProps {
  onOpenModal: () => void;
  voiceState: VoiceState;
  onQuickToggleListening: () => void;
}

export const VoiceAgentDock: React.FC<VoiceAgentDockProps> = ({
  onOpenModal,
  voiceState,
  onQuickToggleListening,
}) => {
  const { t } = useLanguage();

  return (
    <div
      id="floating-voice-agent-dock"
      className="fixed bottom-6 right-6 z-30 flex items-center space-x-2"
    >
      <div className="bg-slate-900/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-1.5 shadow-2xl shadow-amber-500/10 flex items-center space-x-2">
        {/* Quick Voice Interaction Trigger */}
        <button
          onClick={onQuickToggleListening}
          className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
            voiceState === 'listening'
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40 ring-2 ring-rose-400 animate-pulse'
              : voiceState === 'speaking'
              ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/40'
              : 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-500/20'
          }`}
          title={t.voiceDock.buttonLabel}
        >
          {voiceState === 'listening' ? (
            <Mic className="w-5 h-5 animate-bounce" />
          ) : voiceState === 'speaking' ? (
            <Volume2 className="w-5 h-5 animate-pulse" />
          ) : (
            <Mic className="w-5 h-5 fill-current" />
          )}
          <span className="font-bold text-xs sm:text-sm">
            {voiceState === 'listening'
              ? t.voiceDock.listening
              : voiceState === 'speaking'
              ? t.voiceDock.speaking
              : t.voiceDock.buttonLabel}
          </span>
        </button>

        {/* Expand Chat Transcript Modal Button */}
        <button
          onClick={onOpenModal}
          className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
          title={t.voiceDock.expandTitle}
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
