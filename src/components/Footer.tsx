import { Plane, Mail, MapPin, Phone } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLang();

  const quickLinks = [
    { label: t('nav.home'), href: '#hero' },
    { label: t('nav.collaboration'), href: '#collaboration' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.applications'), href: '#applications' },
    { label: t('nav.management'), href: '#management' },
  ];

  const researchAreas = [
    t('research.nav'),
    t('research.cv'),
    t('research.swarm'),
    t('research.edge'),
  ];

  return (
    <footer id="footer" className="bg-[#F8FBFF] border-t border-ice-300/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ice-500 to-ice-600 flex items-center justify-center shadow-md">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-800 tracking-tight">
                REC <span className="text-gradient-sky">Hulkoti</span>
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              {t('footer.desc')}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-500 hover:text-ice-500 transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">{t('footer.research')}</h4>
            <ul className="space-y-2.5">
              {researchAreas.map((r) => (
                <li key={r}>
                  <span className="text-sm text-slate-500">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ice-500 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-500">REC Hulkoti Campus, Hulkoti, Karnataka, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ice-500 shrink-0" />
                <span className="text-sm text-slate-500">research@rechulkoti.edu</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-ice-500 shrink-0" />
                <span className="text-sm text-slate-500">+91 8373 XXXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} REC Hulkoti Drone Innovation Center. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-400 hover:text-ice-500 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="text-xs text-slate-400 hover:text-ice-500 transition-colors">{t('footer.terms')}</a>
            <a href="#" className="text-xs text-slate-400 hover:text-ice-500 transition-colors">{t('footer.accessibility')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
