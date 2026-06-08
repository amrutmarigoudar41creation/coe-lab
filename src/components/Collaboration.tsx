import { ArrowRight, Globe, Handshake, Lightbulb, Rocket } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const featureKeys = [
  { icon: Handshake, title: 'collab.bridge', desc: 'collab.bridgeDesc' },
  { icon: Lightbulb, title: 'collab.research', desc: 'collab.researchDesc' },
  { icon: Rocket, title: 'collab.transfer', desc: 'collab.transferDesc' },
  { icon: Globe, title: 'collab.global', desc: 'collab.globalDesc' },
];

export default function Collaboration() {
  const { t } = useLang();

  return (
    <section id="collaboration" className="relative bg-gradient-collab overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 1000 500" className="w-full max-w-5xl" fill="none" stroke="#0EA5E9" strokeWidth="0.8">
          <circle cx="500" cy="250" r="200" opacity="0.3" />
          <circle cx="500" cy="250" r="160" opacity="0.2" />
          <circle cx="500" cy="250" r="120" opacity="0.15" />
          <ellipse cx="500" cy="250" rx="240" ry="140" opacity="0.2" />
          <path d="M200,180 Q220,160 260,170 T320,190 T300,220 Q280,240 250,235 T220,220 Z" opacity="0.3" />
          <path d="M600,150 Q640,130 680,140 T720,170 T700,200 Q660,220 630,210 T610,180 Z" opacity="0.3" />
          <path d="M450,300 Q480,280 520,290 T550,320 T520,350 Q490,360 460,340 T440,320 Z" opacity="0.3" />
          <path d="M350,140 Q370,120 400,125 T430,150 T410,170 Q380,180 360,165 Z" opacity="0.3" />
          <path d="M700,250 Q730,230 760,240 T780,270 T750,290 Q720,295 700,275 Z" opacity="0.3" />
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-ice-50/30 to-white/60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-200/60 border border-ice-300/50 text-sm font-medium text-ice-600 mb-6 animate-fade-in-up">
            <Handshake className="w-4 h-4" />
            {t('collab.badge')}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 animate-fade-in-up animate-delay-100">
            <span className="text-slate-800">{t('collab.title1')}</span>{' '}
            <span className="text-gradient-sky">{t('collab.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed animate-fade-in-up animate-delay-200">
            {t('collab.desc')}
          </p>
        </div>

        <div className="flex flex-col items-center mb-16 animate-fade-in-up animate-delay-300">
          <div className="flex items-center gap-6 sm:gap-12">
            <div className="glass-card-strong rounded-2xl px-8 py-5 soft-shadow hover-lift">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">REC</div>
                <div className="text-xs sm:text-sm font-medium text-ice-600 mt-0.5">Hulkoti</div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="h-0.5 w-16 sm:w-24 glow-line rounded-full" />
              <ArrowRight className="w-5 h-5 text-ice-500" />
              <div className="h-0.5 w-16 sm:w-24 glow-line rounded-full" />
            </div>

            <div className="glass-card-strong rounded-2xl px-8 py-5 soft-shadow hover-lift">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">Skyraft</div>
                <div className="text-xs sm:text-sm font-medium text-ice-600 mt-0.5">Industries</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureKeys.map((f, i) => (
            <div
              key={f.title}
              className="glass-card-strong rounded-2xl p-6 soft-shadow hover-lift animate-fade-in-up"
              style={{ animationDelay: `${300 + i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-ice-200/60 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-ice-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{t(f.title)}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{t(f.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
