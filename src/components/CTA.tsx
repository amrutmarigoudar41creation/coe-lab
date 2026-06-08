import { ArrowRight, Send } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

export default function CTA() {
  const { t } = useLang();

  const miniStats = [
    { label: t('cta.papers'), value: '25+' },
    { label: t('cta.activeProjects'), value: '50+' },
    { label: t('cta.partners'), value: '15+' },
    { label: t('cta.students'), value: '200+' },
  ];

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="relative glass-card-strong rounded-3xl p-8 sm:p-12 lg:p-16 soft-shadow overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-ice-300/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-ice-200/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                <span className="text-slate-800">{t('cta.title1')}</span>{' '}
                <span className="text-gradient-sky">{t('cta.titleHighlight')}</span>
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                {t('cta.desc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="mailto:research@rechulkoti.edu"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-ice-500 to-ice-600 rounded-xl hover:shadow-xl hover:shadow-ice-500/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  {t('cta.contact')}
                </a>
                <a
                  href="#applications"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-ice-600 bg-white rounded-xl border border-ice-300 hover:bg-ice-200/50 hover:border-ice-400 transition-all duration-300"
                >
                  {t('cta.learnMore')}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                {miniStats.map((item) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-xl p-5 border border-ice-300/50 soft-shadow text-center"
                  >
                    <div className="text-2xl font-extrabold text-slate-800">{item.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
