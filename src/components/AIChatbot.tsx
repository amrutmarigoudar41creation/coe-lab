import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { useLang } from '../context/LanguageContext';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const SYSTEM_PROMPT = `You are an AI assistant for the REC Hulkoti Drone Innovation Center (Centre of Excellence for UAV/Drone Technology). 
Answer questions about:
- Drone technology, UAVs, and aerial systems
- Our research projects: AeroSense Pro (autonomous navigation), SkyWatch AI (object detection), SwarmCoord (multi-drone coordination), MeshLink (mesh networking), EdgePilot (edge AI), CropVision (agriculture), SafeSkies (airspace management), TrustFlight (certification)
- Our collaboration between REC Hulkoti and Skyraft Industries
- Applications: precision agriculture, infrastructure inspection, medical delivery, land surveying, surveillance, logistics
- Our team: Dr. Rajesh Kumar (Director), Prof. Ananya Sharma (Head of Operations), Dr. Vikram Patel (CTO)
- Statistics: 50+ projects, 12 patents, 25+ publications, 40+ researchers, 15+ industry partners
- History and evolution of drone technology
Keep answers concise, friendly, and relevant to drone technology and the center. 
If asked something unrelated, politely redirect to drone-related topics.`;

// Fallback responses when API key is not configured
const fallbackResponses: Record<string, string> = {
  default: "I'm the REC Hulkoti Drone Innovation Center AI assistant. Please configure your Gemini API key in the .env file to enable full AI responses. In the meantime, feel free to explore our website!",
};

export default function AIChatbot() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  // Init Gemini
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          systemInstruction: SYSTEM_PROMPT,
        });
        chatRef.current = model.startChat({
          history: [],
          generationConfig: { maxOutputTokens: 512 },
        });
        setApiReady(true);
      } catch (e) {
        console.error('Gemini init error:', e);
      }
    }
  }, []);

  // Set welcome message on lang change
  useEffect(() => {
    setMessages([{ role: 'bot', text: t('chat.welcome') }]);
  }, [lang]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setTyping(true);

    try {
      if (apiReady && chatRef.current) {
        const result = await chatRef.current.sendMessage(text);
        const response = await result.response;
        const answer = response.text();
        setTyping(false);
        setMessages((prev) => [...prev, { role: 'bot', text: answer }]);
      } else {
        // Fallback if API key not set
        setTimeout(() => {
          setTyping(false);
          setMessages((prev) => [
            ...prev,
            { role: 'bot', text: fallbackResponses.default },
          ]);
        }, 800);
      }
    } catch (error: any) {
      setTyping(false);
      console.error('Gemini error:', error);
      let errMsg = 'Something went wrong. Please try again.';
      if (error?.message?.includes('API_KEY_INVALID') || error?.message?.includes('API key') || error?.message?.includes('401')) {
        errMsg = 'Invalid API key. Please get a valid key from aistudio.google.com and update your .env file.';
      } else if (error?.message?.includes('429') || error?.message?.includes('quota')) {
        errMsg = 'Rate limit reached. Please wait a moment and try again.';
      } else if (error?.message?.includes('SAFETY')) {
        errMsg = 'Response blocked by safety filter. Please rephrase your question.';
      }
      setMessages((prev) => [...prev, { role: 'bot', text: errMsg }]);
    }
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
          open
            ? 'bg-slate-700 rotate-0'
            : 'bg-gradient-to-r from-ice-500 to-ice-600 hover:shadow-xl hover:shadow-ice-500/30 animate-pulse-glow'
        }`}
        aria-label="Toggle AI Chat"
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
      </button>

      {/* Chat panel */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[360px] max-h-[520px] rounded-2xl overflow-hidden transition-all duration-300 origin-bottom-right ${
          open ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-90 opacity-0 pointer-events-none'
        }`}
        style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.12), 0 8px 24px rgba(56,189,248,0.08)' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-ice-500 to-ice-600 px-5 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <div className="text-white font-bold text-sm">{t('chat.title')}</div>
            <div className="text-white/70 text-xs flex items-center gap-1">
              REC Hulkoti
              {apiReady && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-300 ml-1" title="Gemini AI connected" />
              )}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="bg-white h-[340px] overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  m.role === 'bot' ? 'bg-ice-200/60' : 'bg-slate-100'
                }`}
              >
                {m.role === 'bot' ? (
                  <Bot className="w-4 h-4 text-ice-600" />
                ) : (
                  <User className="w-4 h-4 text-slate-500" />
                )}
              </div>
              <div
                className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'bot'
                    ? 'bg-ice-200/40 text-slate-700 rounded-tl-md'
                    : 'bg-ice-500 text-white rounded-tr-md'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-ice-200/60 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-ice-600" />
              </div>
              <div className="bg-ice-200/40 rounded-2xl rounded-tl-md px-4 py-3 text-sm text-slate-400">
                <span className="inline-flex gap-1">
                  <span className="w-1.5 h-1.5 bg-ice-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-ice-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-ice-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="bg-white border-t border-ice-300/40 px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat.placeholder')}
              className="flex-1 bg-ice-50/50 border border-ice-300/50 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-ice-400 focus:ring-1 focus:ring-ice-400/30 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-ice-500 to-ice-600 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-md hover:shadow-ice-500/20 transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
