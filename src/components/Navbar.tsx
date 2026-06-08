import { useState, useEffect } from 'react';
import { Menu, X, Plane, Globe } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t('nav.home'), href: '#hero' },
    { label: t('nav.collaboration'), href: '#collaboration' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.applications'), href: '#applications' },
    { label: t('nav.management'), href: '#management' },
    { label: t('nav.contact'), href: '#footer' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-ice-300/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ice-500 to-ice-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">
              REC <span className="text-gradient-sky">Hulkoti</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-ice-600 rounded-lg hover:bg-ice-200/50 transition-all duration-300"
              >
                {l.label}
              </a>
            ))}

            {/* Language selector */}
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="ml-2 flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 hover:text-ice-600 rounded-lg hover:bg-ice-200/50 transition-all duration-300 border border-ice-300/40"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>

            <a
              href="#collaboration"
              className="ml-3 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-ice-500 to-ice-600 rounded-xl hover:shadow-lg hover:shadow-ice-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              {t('nav.getInvolved')}
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="p-2 rounded-lg text-slate-600 hover:bg-ice-200/50 transition-colors border border-ice-300/40"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              className="p-2 rounded-lg text-slate-600 hover:bg-ice-200/50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-ice-300/40 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-ice-600 rounded-lg hover:bg-ice-200/50 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
