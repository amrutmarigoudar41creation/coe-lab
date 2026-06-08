import { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function VoiceAssistant() {
  const { t, lang } = useLang();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(false);
  const [spoken, setSpoken] = useState(false);

  useEffect(() => {
    setSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window)) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-US';
      utterance.rate = 0.95;
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    },
    [lang],
  );

  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'kn' ? 'kn-IN' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setTranscript('');
      setSpoken(false);
    };

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  }, [lang]);

  useEffect(() => {
    if (transcript && !spoken) {
      setSpoken(true);
      const response =
        lang === 'kn'
          ? `ನೀವು ಹೇಳಿದ್ದು: "${transcript}". ನಮ್ಮ ಡ್ರೋನ್ ನಾವೀನ್ಯ ಕೇಂದ್ರದ ಬಗ್ಗೆ ಹೆಚ್ಚು ತಿಳಿಯಲು ಚಾಟ್ ಸಹಾಯಕವನ್ನು ಬಳಸಿ.`
          : `You said: "${transcript}". For more details about our drone innovation center, please use the AI chat assistant.`;
      speak(response);
    }
  }, [transcript, spoken, lang, speak]);

  if (!supported) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">
      {/* Transcript bubble */}
      {transcript && (
        <div className="glass-card-strong rounded-2xl px-4 py-3 max-w-xs soft-shadow animate-fade-in-up">
          <p className="text-sm text-slate-700 leading-relaxed">{transcript}</p>
        </div>
      )}

      {/* Voice button */}
      <button
        onClick={startListening}
        disabled={listening}
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
          listening
            ? 'bg-red-500 shadow-red-500/30 scale-110'
            : 'bg-white border border-ice-300 hover:shadow-xl hover:shadow-ice-500/15 hover:border-ice-400'
        }`}
        aria-label={t('voice.speak')}
      >
        {listening ? (
          <div className="relative">
            <MicOff className="w-6 h-6 text-white" />
            <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-30" />
          </div>
        ) : (
          <Mic className="w-6 h-6 text-ice-600" />
        )}
      </button>

      {/* Label */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 border border-ice-300/40 backdrop-blur-sm shadow-sm">
        <Volume2 className="w-3.5 h-3.5 text-ice-500" />
        <span className="text-[11px] font-medium text-slate-500">
          {listening ? t('voice.listening') : t('voice.speak')}
        </span>
      </div>
    </div>
  );
}
