import { ChevronDown, Cpu, Satellite, Zap } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

function DroneSVG() {
  return (
    <div className="relative animate-float">
      <svg viewBox="0 0 200 120" className="w-64 sm:w-80 lg:w-96 drop-shadow-2xl" fill="none">
        <ellipse cx="100" cy="65" rx="30" ry="12" fill="url(#bodyGrad)" stroke="#0EA5E9" strokeWidth="1.5" />
        <circle cx="100" cy="75" r="5" fill="#0EA5E9" opacity="0.8" />
        <circle cx="100" cy="75" r="2.5" fill="#38BDF8" />
        <line x1="70" y1="60" x2="35" y2="40" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <line x1="130" y1="60" x2="165" y2="40" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <line x1="75" y1="68" x2="45" y2="88" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <line x1="125" y1="68" x2="155" y2="88" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="35" cy="38" rx="22" ry="4" fill="url(#propGrad)" opacity="0.6">
          <animateTransform attributeName="transform" type="rotate" from="0 35 38" to="360 35 38" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="165" cy="38" rx="22" ry="4" fill="url(#propGrad)" opacity="0.6">
          <animateTransform attributeName="transform" type="rotate" from="0 165 38" to="360 165 38" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="45" cy="86" rx="20" ry="4" fill="url(#propGrad)" opacity="0.6">
          <animateTransform attributeName="transform" type="rotate" from="0 45 86" to="360 45 86" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="155" cy="86" rx="20" ry="4" fill="url(#propGrad)" opacity="0.6">
          <animateTransform attributeName="transform" type="rotate" from="0 155 86" to="360 155 86" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
        <circle cx="80" cy="62" r="2" fill="#22D3EE">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="62" r="2" fill="#22D3EE">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" begin="0.5s" />
        </circle>
        <defs>
          <linearGradient id="bodyGrad" x1="70" y1="53" x2="130" y2="77">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="propGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="#38BDF8" />
            <stop offset="70%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function FloatingParticle({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <div
      className="absolute rounded-full bg-ice-500/20 animate-float"
      style={{
        left: `${x}%`,
        top: `${20 + delay * 10}%`,
        width: size,
        height: size,
        animationDelay: `${delay}s`,
        animationDuration: `${5 + delay}s`,
      }}
    />
  );
}

export default function Hero() {
  const { t } = useLang();
  const particles = Array.from({ length: 8 }, (_, i) => ({
    delay: i * 0.7,
    x: 10 + i * 10,
    size: 4 + (i % 3) * 3,
  }));

  return (
    <section id="hero" className="relative min-h-screen bg-gradient-hero overflow-hidden flex items-center">
      <div className="absolute top-20 left-10 w-48 h-20 bg-ice-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute top-40 right-20 w-64 h-24 bg-ice-200/30 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute bottom-32 left-1/4 w-40 h-16 bg-ice-100/40 rounded-full blur-2xl animate-float-slow" />

      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Text — left column */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-200/60 border border-ice-300/50 text-sm font-medium text-ice-600">
              <Zap className="w-4 h-4" />
              {t('hero.badge')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight">
              <span className="text-slate-800">{t('hero.title1')}</span>{' '}
              <span className="text-gradient-sky">{t('hero.titleHighlight')}</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 max-w-xl leading-relaxed">
              {t('hero.desc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#collaboration"
                className="px-8 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-ice-500 to-ice-600 rounded-xl hover:shadow-xl hover:shadow-ice-500/25 transition-all duration-300 hover:-translate-y-0.5 text-center"
              >
                {t('hero.explore')}
              </a>
              <a
                href="#applications"
                className="px-8 py-3.5 text-sm font-semibold text-ice-600 bg-white rounded-xl border border-ice-300 hover:bg-ice-200/50 hover:border-ice-400 transition-all duration-300 text-center soft-shadow"
              >
                {t('hero.viewApps')}
              </a>
            </div>

            <div className="flex gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-ice-500" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">50+</div>
                  <div className="text-xs text-slate-500">{t('hero.projects')}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Satellite className="w-5 h-5 text-ice-500" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">12</div>
                  <div className="text-xs text-slate-500">{t('hero.patents')}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-ice-500" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">5</div>
                  <div className="text-xs text-slate-500">{t('hero.industries')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Drone — right column */}
          <div className="flex items-center justify-center animate-fade-in animate-delay-300">
            <DroneSVG />
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animate-delay-600">
        <span className="text-xs text-slate-400 font-medium tracking-wider uppercase">{t('hero.scroll')}</span>
        <ChevronDown className="w-5 h-5 text-ice-500 animate-bounce" />
      </div>
    </section>
  );
}
