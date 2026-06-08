import { Linkedin, Mail, Award, BookOpen } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const team = [
  {
    name: 'Shri.Sachin.D.Patil',
    role: "Secretary REC Society's",
    tag: 'Secretary',
    bio: 'Ph.D. in Aerospace Engineering with 15+ years in autonomous systems research.',
    initials: 'AM',
    image: '/images/amrut-marigoudar.avif',
  },
  {
    name: 'Prof. Ananya Sharma',
    role: 'Head of Operations',
    tag: 'Operations',
    bio: 'Expert in UAV fleet management and multi-agent coordination systems.',
    initials: 'AS',
    image: '',
  },
  {
    name: 'Dr.V.Patil',
    role: 'Administrator',
    tag: 'Technology',
    bio: 'Pioneer in computer vision for aerial platforms with 8 granted patents.',
    initials: 'VP',
    image: '',
  },
  {
    name: 'Ms. Priya Desai',
    role: 'Industry Liaison',
    tag: 'Partnerships',
    bio: 'Bridging academic innovation with industry deployment for 10+ years.',
    initials: 'PD',
    image: '',
  },
  {
    name: 'Dr. Suresh Iyer',
    role: 'Lead Researcher',
    tag: 'AI & ML',
    bio: 'Specialist in edge AI and real-time decision-making for autonomous drones.',
    initials: 'SI',
    image: '',
  },
  {
    name: 'Mr. Arjun Mehta',
    role: 'Project Manager',
    tag: 'Projects',
    bio: 'PMP certified with expertise in managing large-scale drone technology programs.',
    initials: 'AM',
    image: '',
  },
];

export default function Management() {
  const { t } = useLang();

  return (
    <section id="management" className="relative bg-gradient-to-b from-white via-ice-50/40 to-white overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-200/60 border border-ice-300/50 text-sm font-medium text-ice-600 mb-6 animate-fade-in-up">
            <Award className="w-4 h-4" />
            {t('mgmt.badge')}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 animate-fade-in-up animate-delay-100">
            <span className="text-slate-800">{t('mgmt.title1')}</span>{' '}
            <span className="text-gradient-sky">{t('mgmt.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed animate-fade-in-up animate-delay-200">
            {t('mgmt.desc')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((m, i) => (
            <div
              key={m.name}
              className="glass-card-strong rounded-2xl p-6 soft-shadow hover-lift animate-fade-in-up text-center"
              style={{ animationDelay: `${200 + i * 100}ms` }}
            >
              <div className="relative mx-auto w-24 h-24 mb-5">
                {m.image ? (
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-24 h-24 rounded-2xl object-cover shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-ice-200 to-ice-300 flex items-center justify-center text-2xl font-bold text-ice-700">
                    {m.initials}
                  </div>
                )}
                <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-lg bg-white border border-ice-300/60 text-[10px] font-semibold text-ice-600 shadow-sm">
                  {m.tag}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{m.name}</h3>
              <p className="text-sm font-medium text-ice-600 mb-3">{m.role}</p>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{m.bio}</p>
              <div className="flex items-center justify-center gap-3">
                <button className="w-8 h-8 rounded-lg bg-ice-200/50 flex items-center justify-center hover:bg-ice-300/50 transition-colors" aria-label="Email">
                  <Mail className="w-4 h-4 text-ice-600" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-ice-200/50 flex items-center justify-center hover:bg-ice-300/50 transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4 text-ice-600" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-ice-200/50 flex items-center justify-center hover:bg-ice-300/50 transition-colors" aria-label="Publications">
                  <BookOpen className="w-4 h-4 text-ice-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
