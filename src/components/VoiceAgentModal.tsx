import React, { useState, useEffect, useRef } from 'react';
import { VoiceState, VoiceMessage, CalculatorState } from '../types';
import { COMPANY_INFO, VOICE_PROMPTS } from '../data/mockData';
import {
  X,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Trash2,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  Bot,
  User,
  PhoneCall,
  MapPin,
  CalendarCheck
} from 'lucide-react';

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  voiceState: VoiceState;
  volumeLevel: number;
  currentTranscript: string;
  messages: VoiceMessage[];
  onStartListening: () => void;
  onStopListening: () => void;
  onStopSpeaking: () => void;
  onSendMessage: (text: string) => void;
  onClearHistory: () => void;
  calculatorState?: CalculatorState;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const VoiceAgentModal: React.FC<VoiceAgentModalProps> = ({
  isOpen,
  onClose,
  voiceState,
  volumeLevel,
  currentTranscript,
  messages,
  onStartListening,
  onStopListening,
  onStopSpeaking,
  onSendMessage,
  onClearHistory,
  isMuted,
  onToggleMute,
}) => {
  const [typedMessage, setTypedMessage] = useState('');
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, currentTranscript, isOpen]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (typedMessage.trim()) {
      onSendMessage(typedMessage.trim());
      setTypedMessage('');
    }
  };

  const isMicActive = voiceState === 'listening';
  const isSpeaking = voiceState === 'speaking';
  const isProcessing = voiceState === 'processing';

  return (
    <div
      id="voice-agent-dialog-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[650px] max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-slate-950 font-bold shadow">
                <Bot className="w-5 h-5 fill-slate-950" />
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-950 ${
                  isMicActive
                    ? 'bg-rose-500 animate-ping'
                    : isSpeaking
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
              ></span>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-heading font-bold text-base text-white">
                  SolVoice AI Solar Advisor
                </h3>
                <span className="text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  Soltech Industries
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Tagaytay City • Residential, Commercial & Industrial Clean Energy
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleMute}
              className={`p-2 rounded-xl text-xs transition-colors ${
                isMuted
                  ? 'bg-rose-950/60 text-rose-300 border border-rose-800'
                  : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
              }`}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              onClick={onClearHistory}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 border border-slate-700 transition-colors"
              title="Reset Chat Session"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-900/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role !== 'user' && (
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                <p>{msg.content}</p>
                <span
                  className={`text-[10px] font-mono mt-1.5 block opacity-60 ${
                    msg.role === 'user' ? 'text-slate-900 text-right' : 'text-slate-400'
                  }`}
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {/* Live Mic Transcript streaming */}
          {isMicActive && currentTranscript && (
            <div className="flex items-start space-x-3 justify-end animate-fadeIn">
              <div className="max-w-[80%] bg-amber-500/80 text-slate-950 font-medium rounded-2xl rounded-tr-none px-4 py-3 text-xs sm:text-sm italic">
                <span>{currentTranscript}</span>
                <span className="inline-block w-1.5 h-3.5 bg-slate-950 ml-1 animate-pulse"></span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                <Mic className="w-4 h-4 animate-bounce" />
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="flex items-center space-x-2 text-xs text-amber-400 font-mono pl-11">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>SolVoice is analyzing Soltech solar specifications...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Quick Inquiries */}
        <div className="px-6 py-2 bg-slate-950/60 border-t border-slate-800/80 overflow-x-auto flex items-center space-x-2 scrollbar-none">
          <span className="text-[11px] font-mono text-slate-400 uppercase shrink-0">
            Suggested:
          </span>
          {VOICE_PROMPTS.map((prompt, idx) => {
            const cleaned = prompt.replace(/^🎙️\s*"/, '').replace(/"$/, '');
            return (
              <button
                key={idx}
                onClick={() => onSendMessage(cleaned)}
                className="whitespace-nowrap px-3 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/40 text-[11px] text-slate-300 hover:text-amber-300 transition-colors shrink-0"
              >
                {cleaned}
              </button>
            );
          })}
        </div>

        {/* Interactive Bottom Control Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center space-x-3">
          {/* Main Push to Talk Mic Button */}
          <button
            onClick={
              isMicActive
                ? onStopListening
                : isSpeaking
                ? onStopSpeaking
                : onStartListening
            }
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shrink-0 shadow-lg ${
              isMicActive
                ? 'bg-rose-600 text-white ring-4 ring-rose-500/40 animate-pulse'
                : isSpeaking
                ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-400/40'
                : 'bg-gradient-to-tr from-emerald-600 to-amber-500 text-slate-950 hover:scale-105'
            }`}
            title={
              isMicActive
                ? 'Click to stop listening'
                : isSpeaking
                ? 'Click to stop audio'
                : 'Click to speak'
            }
          >
            {isMicActive ? (
              <Mic className="w-6 h-6 animate-bounce" />
            ) : isSpeaking ? (
              <Volume2 className="w-6 h-6 animate-pulse" />
            ) : (
              <Mic className="w-6 h-6 fill-slate-950" />
            )}
          </button>

          {/* Fallback Text Input */}
          <form onSubmit={handleSend} className="flex-1 flex items-center space-x-2">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder={
                isMicActive
                  ? 'Listening to microphone...'
                  : 'Ask about 3.3kW-12.9kW packages, Net Metering, or site visits...'
              }
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={!typedMessage.trim() || isProcessing}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
