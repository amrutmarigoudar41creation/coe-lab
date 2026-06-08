import { FileText, GraduationCap, Users, Zap } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const statKeys = [
  { icon: FileText, value: '25+', label: 'stats.publications' },
  { icon: GraduationCap, value: '40+', label: 'stats.researchers' },
  { icon: Users, value: '15+', label: 'stats.partners' },
  { icon: Zap, value: '12', label: 'stats.patents' },
];

export default function Stats() {
  const { t } = useLang();

  return (
    <section className="relative bg-gradient-to-r from-ice-500 via-ice-600 to-ice-500 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statKeys.map((s, i) => (
            <div
              key={s.label}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 border border-white/20">
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{s.value}</div>
              <div className="text-sm text-white/70 font-medium">{t(s.label)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
