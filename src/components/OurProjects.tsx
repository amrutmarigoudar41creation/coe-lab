import { BadgeCheck, Cpu, Eye, Layers, Microscope, Plane, Radio, Wifi } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const projectDefs = [
  { icon: Plane, title: 'AeroSense Pro', tag: 'Autonomous Navigation', status: 'Active', descKey: 'proj.aerosense', progress: 78, team: 8 },
  { icon: Eye, title: 'SkyWatch AI', tag: 'Computer Vision', status: 'Active', descKey: 'proj.skywatch', progress: 62, team: 6 },
  { icon: Layers, title: 'SwarmCoord', tag: 'Swarm Intelligence', status: 'Active', descKey: 'proj.swarmcoord', progress: 45, team: 10 },
  { icon: Wifi, title: 'MeshLink', tag: 'Communication', status: 'Completed', descKey: 'proj.meshlink', progress: 100, team: 5 },
  { icon: Cpu, title: 'EdgePilot', tag: 'Edge Computing', status: 'Active', descKey: 'proj.edgepilot', progress: 55, team: 7 },
  { icon: Microscope, title: 'CropVision', tag: 'Precision Agriculture', status: 'Completed', descKey: 'proj.cropvision', progress: 100, team: 4 },
  { icon: Radio, title: 'SafeSkies', tag: 'Airspace Management', status: 'Active', descKey: 'proj.safeskies', progress: 33, team: 9 },
  { icon: BadgeCheck, title: 'TrustFlight', tag: 'Certification', status: 'In Review', descKey: 'proj.trustflight', progress: 88, team: 3 },
];

const statusStyles: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  Completed: 'bg-ice-200/60 text-ice-600 border-ice-300/60',
  'In Review': 'bg-amber-50 text-amber-600 border-amber-200',
};

const filterKeys = [
  { key: 'projects.all', value: 'All' },
  { key: 'projects.active', value: 'Active' },
  { key: 'projects.completed', value: 'Completed' },
  { key: 'projects.inReview', value: 'In Review' },
];

export default function OurProjects() {
  const { t } = useLang();

  return (
    <section id="projects" className="relative bg-gradient-to-b from-white via-ice-50/30 to-white overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-200/60 border border-ice-300/50 text-sm font-medium text-ice-600 mb-6 animate-fade-in-up">
            <Microscope className="w-4 h-4" />
            {t('projects.badge')}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 animate-fade-in-up animate-delay-100">
            <span className="text-slate-800">{t('projects.title1')}</span>{' '}
            <span className="text-gradient-sky">{t('projects.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed animate-fade-in-up animate-delay-200">
            {t('projects.desc')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 animate-fade-in-up animate-delay-300">
          {filterKeys.map((f, i) => (
            <button
              key={f.value}
              className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-300 ${
                i === 0
                  ? 'bg-ice-500 text-white border-ice-500 shadow-md shadow-ice-500/20'
                  : 'bg-white text-slate-500 border-ice-300/50 hover:bg-ice-200/50 hover:text-ice-600 hover:border-ice-400'
              }`}
            >
              {t(f.key)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectDefs.map((p, i) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl border border-ice-300/50 soft-shadow hover-lift p-6 animate-fade-in-up flex flex-col"
              style={{ animationDelay: `${300 + i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-ice-200/60 flex items-center justify-center shrink-0">
                  <p.icon className="w-5 h-5 text-ice-600" />
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${statusStyles[p.status]}`}>
                  {p.status === 'Active' ? t('projects.active') : p.status === 'Completed' ? t('projects.completed') : t('projects.inReview')}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800 mb-1">{p.title}</h3>
              <p className="text-xs font-medium text-ice-600 mb-3">{p.tag}</p>
              <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-1">{t(p.descKey)}</p>

              <div className="mt-auto">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-400 font-medium">{t('projects.progress')}</span>
                  <span className="text-xs font-semibold text-slate-600">{p.progress}%</span>
                </div>
                <div className="h-1.5 bg-ice-200/60 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      p.progress === 100
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                        : 'bg-gradient-to-r from-ice-500 to-ice-600'
                    }`}
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
                <div className="flex items-center gap-1 mt-3">
                  <div className="w-5 h-5 rounded-full bg-ice-200/60 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-ice-600">{p.team}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{t('projects.teamMembers')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
