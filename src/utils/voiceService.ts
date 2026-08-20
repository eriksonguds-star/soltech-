import { CalculatorState, VoiceMessage } from '../types';
import { Language } from '../data/translations';

export class VoiceService {
  private recognition: any = null;
  private isListening: boolean = false;
  private synthesis: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private mediaStream: MediaStream | null = null;
  private animFrameId: number | null = null;
  public currentLanguage: Language = 'en';

  public onVolumeChange?: (volume: number) => void;
  public onTranscriptChange?: (text: string, isFinal: boolean) => void;
  public onStateChange?: (state: 'idle' | 'listening' | 'processing' | 'speaking' | 'error') => void;
  public onError?: (errorMessage: string) => void;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis || null;
      this.initRecognition();
    }
  }

  public setLanguage(lang: Language) {
    this.currentLanguage = lang;
    if (this.recognition) {
      this.recognition.lang = lang === 'tl' ? 'fil-PH' : 'en-US';
    }
  }

  private initRecognition() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = this.currentLanguage === 'tl' ? 'fil-PH' : 'en-US';

      this.recognition.onstart = () => {
        this.isListening = true;
        this.onStateChange?.('listening');
      };

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const currentText = finalTranscript || interimTranscript;
        if (currentText) {
          this.onTranscriptChange?.(currentText, Boolean(finalTranscript));
        }
      };

      this.recognition.onerror = (event: any) => {
        console.warn('Speech recognition event error:', event.error);
        if (event.error === 'not-allowed') {
          this.onError?.('Microphone permission was denied. Please allow microphone access to talk to the AI voice agent.');
        } else if (event.error !== 'no-speech') {
          this.onError?.(`Speech recognition error: ${event.error}`);
        }
        this.stopAudioAnalysis();
        this.onStateChange?.('idle');
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.stopAudioAnalysis();
      };
    }
  }

  public async startListening(): Promise<boolean> {
    try {
      this.stopSpeaking();

      // Start Audio Context for live visualizer
      try {
        if (!this.audioContext || this.audioContext.state === 'suspended') {
          this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const source = this.audioContext.createMediaStreamSource(this.mediaStream);
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 64;
        source.connect(this.analyser);

        this.startAudioAnalysis();
      } catch (micErr) {
        console.warn('Could not start audio analyser stream:', micErr);
      }

      if (this.recognition) {
        this.recognition.lang = this.currentLanguage === 'tl' ? 'fil-PH' : 'en-US';
        this.recognition.start();
        return true;
      } else {
        this.onError?.('Speech recognition is not natively supported in this browser. You can also type or use quick prompts.');
        this.onStateChange?.('idle');
        return false;
      }
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      this.stopAudioAnalysis();
      this.onStateChange?.('idle');
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
    }
    this.isListening = false;
    this.stopAudioAnalysis();
  }

  private startAudioAnalysis() {
    if (!this.analyser) return;
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);

    const updateVolume = () => {
      if (!this.analyser) return;
      this.analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      const average = sum / dataArray.length;
      const normalized = Math.min(100, Math.round((average / 128) * 100));
      this.onVolumeChange?.(normalized);
      this.animFrameId = requestAnimationFrame(updateVolume);
    };

    updateVolume();
  }

  private stopAudioAnalysis() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = null;
    }
    this.onVolumeChange?.(0);
  }

  public stopSpeaking() {
    if (this.synthesis && this.synthesis.speaking) {
      this.synthesis.cancel();
    }
    this.currentUtterance = null;
    if (!this.isListening) {
      this.onStateChange?.('idle');
    }
  }

  public speak(text: string, onEndCallback?: () => void) {
    this.stopSpeaking();
    if (!this.synthesis) {
      onEndCallback?.();
      return;
    }

    // Clean markdown asterisks or special tokens for natural speech
    const cleanText = text
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/#/g, '')
      .replace(/\[.*?\]/g, '')
      .replace(/`/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance = utterance;

    // Pick best voice matching language
    const voices = this.synthesis.getVoices();
    if (this.currentLanguage === 'tl') {
      const filVoice = voices.find((v) => v.lang.startsWith('fil') || v.lang.startsWith('tl'));
      if (filVoice) {
        utterance.voice = filVoice;
      }
    } else {
      const englishVoice = voices.find(
        (v) => (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('David') || v.name.includes('English')) && v.lang.startsWith('en')
      ) || voices.find((v) => v.lang.startsWith('en'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }
    }

    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      this.onStateChange?.('speaking');
      this.simulateSpeechVolume();
    };

    utterance.onend = () => {
      this.onStateChange?.('idle');
      this.onVolumeChange?.(0);
      onEndCallback?.();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      this.onStateChange?.('idle');
      this.onVolumeChange?.(0);
      onEndCallback?.();
    };

    this.synthesis.speak(utterance);
  }

  private simulateSpeechVolume() {
    let active = true;
    const interval = setInterval(() => {
      if (!this.synthesis?.speaking || !active) {
        clearInterval(interval);
        this.onVolumeChange?.(0);
        return;
      }
      const randomVol = Math.floor(Math.random() * 50) + 35;
      this.onVolumeChange?.(randomVol);
    }, 120);

    setTimeout(() => {
      active = false;
      clearInterval(interval);
    }, 45000);
  }

  public async queryAI(
    prompt: string,
    history: VoiceMessage[] = [],
    calculatorState?: CalculatorState,
    language: Language = 'en'
  ): Promise<{ text: string; action?: string }> {
    this.onStateChange?.('processing');

    try {
      const res = await fetch('/api/voice-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: prompt,
          history: history.map((h) => ({ role: h.role, content: h.content })),
          calculatorState,
          language,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      return {
        text: data.text || (language === 'tl' ? 'Nasuri ko na ang inyong kahilingan. Paano ko pa matutulungan ang inyong tahanan o negosyo?' : 'I have analyzed your request. How else can I assist your solar transition?'),
        action: data.action,
      };
    } catch (err: any) {
      console.error('Error querying voice agent API:', err);
      // High quality local fallback response
      if (language === 'tl') {
        return {
          text: `Maligayang pagdating sa Soltech Industries! Ang kinabukasan ay kasing liwanag ng araw. Nagbibigay kami ng libreng konsultasyon at site visit sa Tagaytay at buong Pilipinas para sa aming 3.3kW hanggang 12.9kW+ Grid-Tied at Hybrid solar packages. Tumawag sa 0917-886-9290 para sa pinakabagong presyo!`,
          action: 'voice_reply',
        };
      }
      return {
        text: `Welcome to Soltech Industries! As our slogan says, "the future is as bright as the sun." We provide turnkey solar installations and free site visits in Tagaytay and nationwide. Contact 0917-886-9290 for customized package pricing.`,
        action: 'voice_reply',
      };
    }
  }
}

export const voiceService = new VoiceService();
