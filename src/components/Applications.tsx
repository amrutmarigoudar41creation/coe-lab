import { useState } from 'react';
import { Map } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const timeline = [
  {
    year: '1917',
    title: 'The Birth of Drone Technology',
    subtitle: 'Kettering Bug (USA)',
    description:
      'The first known drone was the Kettering Bug, developed during World War I by Charles Kettering.',
    features: [
      'Unmanned aircraft powered by a small engine',
      'Followed a pre-programmed route',
      'Designed to carry explosives',
    ],
    importance: [
      'First attempt at creating an autonomous flying machine',
      'Foundation of modern UAV technology',
    ],
    category: 'Military',
    color: 'from-amber-500 to-orange-600',
  },
  {
    year: '1935',
    title: 'The Queen Bee Drone',
    subtitle: 'Development of Radio-Controlled Aircraft',
    description:
      'The British Royal Navy introduced the de Havilland DH.82B Queen Bee.',
    features: [
      'Controlled remotely using radio signals',
      'Used as a target aircraft for military training',
    ],
    importance: [
      'Origin of the term "Drone"',
      'Demonstrated practical remote-control technology',
    ],
    category: 'Military',
    color: 'from-red-500 to-rose-600',
  },
  {
    year: '1940–1945',
    title: 'World War II',
    subtitle: 'Advancement of Unmanned Aircraft',
    description:
      'During World War II, many countries developed radio-controlled aircraft.',
    features: [
      'Military training',
      'Target practice',
      'Experimental reconnaissance missions',
      'Better radio communication',
      'Improved flight stability',
      'Enhanced engine reliability',
    ],
    importance: [
      'Established drones as useful military assets',
    ],
    category: 'Military',
    color: 'from-slate-600 to-slate-800',
  },
  {
    year: '1950s–1960s',
    title: 'Surveillance Era',
    subtitle: 'Cold War Reconnaissance',
    description:
      'The Cold War increased demand for intelligence gathering, driving UAV development.',
    features: [
      'Long-range surveillance UAVs',
      'High-altitude reconnaissance systems',
      'Border monitoring',
      'Military intelligence',
      'Enemy territory observation',
    ],
    importance: [
      'Reduced risk to pilots',
      'Improved strategic information collection',
    ],
    category: 'Surveillance',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    year: '1973',
    title: 'Israeli UAV Revolution',
    subtitle: 'Real-Time Battlefield Intelligence',
    description:
      'Israel became a pioneer in UAV development with live video transmission technology.',
    features: [
      'Live video transmission',
      'Real-time battlefield monitoring',
      'Improved remote-control systems',
      'Reconnaissance',
      'Target identification',
      'Artillery support',
    ],
    importance: [
      'Changed modern military tactics',
      'Influenced drone programs worldwide',
    ],
    category: 'Military',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    year: '1982',
    title: 'Combat-Proven Drones',
    subtitle: 'Lebanon War',
    description:
      'Israeli UAVs successfully demonstrated battlefield effectiveness in the Lebanon War.',
    features: [
      'Enemy radar detection',
      'Real-time intelligence',
      'Mission support',
    ],
    importance: [
      'Proved drones could significantly improve military operations',
      'Increased global investment in UAV research',
    ],
    category: 'Military',
    color: 'from-orange-600 to-red-700',
  },
  {
    year: '1991',
    title: 'Gulf War',
    subtitle: 'Large-Scale Military Deployment',
    description:
      'Drones became an important military tool during the Gulf War.',
    features: [
      'Surveillance',
      'Target acquisition',
      'Battle damage assessment',
      'Reduced human risk',
      'Faster intelligence gathering',
    ],
    importance: [
      'Marked widespread military acceptance of UAVs',
    ],
    category: 'Military',
    color: 'from-yellow-600 to-amber-700',
  },
  {
    year: '1995',
    title: 'Predator Drone Era',
    subtitle: 'Introduction of the MQ-1 Predator',
    description:
      'The MQ-1 Predator transformed military drone operations with satellite communication.',
    features: [
      'GPS navigation',
      'Satellite communication',
      'Long flight endurance',
      'Real-time video streaming',
      'Surveillance & intelligence gathering',
      'Security missions',
    ],
    importance: [
      'Became one of the most influential UAVs in history',
      'Demonstrated global remote operation capability',
    ],
    category: 'Military',
    color: 'from-violet-600 to-purple-700',
  },
  {
    year: '2000–2005',
    title: 'GPS & Digital Technologies',
    subtitle: 'Smart Navigation Systems',
    description:
      'Advancements in electronics improved drone performance with GPS and digital controllers.',
    features: [
      'GPS navigation',
      'Digital flight controllers',
      'Miniaturized sensors',
      'Improved batteries',
    ],
    importance: [
      'Higher accuracy and better stability',
      'Longer flight duration',
    ],
    category: 'Technology',
    color: 'from-cyan-600 to-sky-700',
  },
  {
    year: '2006',
    title: 'Beginning of Commercial Drones',
    subtitle: 'Expansion Beyond Military Use',
    description:
      'Governments began allowing civilian drone operations, opening a new industry.',
    features: [
      'Photography',
      'Environmental monitoring',
      'Infrastructure inspection',
      'Scientific research',
    ],
    importance: [
      'Started the commercial drone industry',
    ],
    category: 'Commercial',
    color: 'from-lime-600 to-green-700',
  },
  {
    year: '2010',
    title: 'Rise of Consumer Quadcopters',
    subtitle: 'Affordable Drone Technology',
    description:
      'Advances in electronics reduced manufacturing costs, making drones widely accessible.',
    features: [
      'Easy controls',
      'Lightweight design',
      'HD cameras',
      'Recreation & education',
      'Personal photography',
    ],
    importance: [
      'Made drones accessible to ordinary users',
    ],
    category: 'Consumer',
    color: 'from-pink-500 to-rose-600',
  },
  {
    year: '2013',
    title: 'Consumer Drone Revolution',
    subtitle: 'Launch of the DJI Phantom',
    description:
      'The DJI Phantom became one of the most successful consumer drones ever made.',
    features: [
      'GPS stabilization',
      'High-quality camera',
      'Easy mobile control',
      'Aerial photography & videography',
      'Mapping',
    ],
    importance: [
      'Popularized drones worldwide',
      'Created a huge commercial drone market',
    ],
    category: 'Consumer',
    color: 'from-sky-500 to-blue-600',
  },
  {
    year: '2015–2018',
    title: 'Intelligent Drones',
    subtitle: 'Integration of Artificial Intelligence',
    description:
      'Drones began incorporating AI and computer vision for autonomous operations.',
    features: [
      'Obstacle avoidance',
      'Face recognition',
      'Object tracking',
      'Automated flight paths',
      'Security & agriculture',
    ],
    importance: [
      'Reduced human intervention',
      'Increased operational safety',
    ],
    category: 'AI',
    color: 'from-indigo-500 to-violet-600',
  },
  {
    year: '2020',
    title: 'Industrial Drone Expansion',
    subtitle: 'Commercial Adoption Across Industries',
    description:
      'Drones became critical tools in agriculture, surveying, disaster management, and logistics.',
    features: [
      'Crop monitoring & precision spraying',
      'Disease detection',
      '3D terrain modeling & land surveys',
      'Search and rescue',
      'Flood & fire monitoring',
      'Package & medical supply delivery',
    ],
    importance: [
      'Expanded drone usage far beyond military applications',
    ],
    category: 'Industrial',
    color: 'from-teal-500 to-emerald-600',
  },
  {
    year: '2023',
    title: 'AI-Powered Autonomous Drones',
    subtitle: 'Advanced Intelligent Systems',
    description:
      'Modern drones use advanced AI algorithms for real-time decisions and swarm coordination.',
    features: [
      'Real-time object detection',
      'Autonomous decision-making',
      'Swarm coordination',
      'Predictive route planning',
      'Smart agriculture & surveillance',
      'Emergency response',
    ],
    importance: [
      'Fully autonomous operations becoming reality',
      'Swarm intelligence enabling complex missions',
    ],
    category: 'AI',
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    year: '2025–2026',
    title: 'Next Generation Drone Ecosystem',
    subtitle: 'Future of Drone Technology',
    description:
      'Current developments focus on full autonomy, 5G connectivity, swarm operations, and urban air mobility.',
    features: [
      'Fully autonomous & self-learning flight systems',
      'Ultra-low latency 5G communication',
      'Real-time HD video transmission',
      'Multiple drones working collaboratively',
      'BVLOS long-distance autonomous missions',
      'Autonomous air taxis & smart-city drone networks',
    ],
    importance: [
      'Reshaping transportation and urban infrastructure',
      'Enabling large-area monitoring and delivery networks',
    ],
    category: 'Future',
    color: 'from-rose-500 to-orange-500',
  },
];

const categoryColors: Record<string, string> = {
  Military: 'bg-red-100 text-red-700',
  Surveillance: 'bg-blue-100 text-blue-700',
  Technology: 'bg-cyan-100 text-cyan-700',
  Commercial: 'bg-green-100 text-green-700',
  Consumer: 'bg-pink-100 text-pink-700',
  AI: 'bg-violet-100 text-violet-700',
  Industrial: 'bg-teal-100 text-teal-700',
  Future: 'bg-orange-100 text-orange-700',
};

export default function Applications() {
  const { t } = useLang();
  const [selected, setSelected] = useState(0);
  const entry = timeline[selected];

  return (
    <section id="applications" className="bg-white relative overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-200/60 border border-ice-300/50 text-sm font-medium text-ice-600 mb-6 animate-fade-in-up">
            <Map className="w-4 h-4" />
            {t('apps.badge')}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 animate-fade-in-up animate-delay-100">
            <span className="text-slate-800">{t('apps.title1')}</span>{' '}
            <span className="text-gradient-sky">{t('apps.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed animate-fade-in-up animate-delay-200">
            {t('apps.desc')}
          </p>
        </div>

        {/* Intro paragraph */}
        <div className="max-w-4xl mx-auto mb-14 p-6 rounded-2xl bg-ice-50/60 border border-ice-200/50 text-slate-600 text-base leading-relaxed animate-fade-in-up animate-delay-300">
          <strong className="text-slate-800">A Drone</strong>, also known as an{' '}
          <strong className="text-ice-600">Unmanned Aerial Vehicle (UAV)</strong>, is an aircraft
          that operates without a human pilot on board. Drones have evolved from simple
          radio-controlled military targets to highly intelligent autonomous systems capable of
          surveillance, mapping, delivery, agriculture, disaster management, and military operations.
        </div>

        {/* Year buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {timeline.map((item, i) => (
            <button
              key={item.year}
              onClick={() => setSelected(i)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                selected === i
                  ? 'bg-gradient-to-r ' + item.color + ' text-white border-transparent shadow-lg scale-105'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-ice-400 hover:text-ice-600 hover:bg-ice-50'
              }`}
            >
              {item.year}
            </button>
          ))}
        </div>

        {/* Landscape detail panel */}
        <div className="rounded-3xl overflow-hidden border border-ice-200/60 soft-shadow animate-fade-in-up">
          {/* Top colour bar */}
          <div className={`h-2 w-full bg-gradient-to-r ${entry.color}`} />

          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left — year + title */}
            <div className={`bg-gradient-to-br ${entry.color} p-8 sm:p-10 flex flex-col justify-center`}>
              <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold mb-4 ${categoryColors[entry.category]}`}>
                {entry.category}
              </span>
              <div className="text-white/70 text-5xl sm:text-7xl font-extrabold leading-none mb-3 tracking-tight">
                {entry.year}
              </div>
              <h3 className="text-white text-2xl sm:text-3xl font-bold mb-2">
                {entry.title}
              </h3>
              <p className="text-white/80 text-base font-medium">
                {entry.subtitle}
              </p>
              <p className="text-white/70 text-sm mt-4 leading-relaxed">
                {entry.description}
              </p>
            </div>

            {/* Right — features & importance */}
            <div className="bg-white p-8 sm:p-10 flex flex-col gap-6 justify-center">
              <div>
                <h4 className="text-sm font-bold text-ice-600 uppercase tracking-widest mb-3">
                  Features / Applications
                </h4>
                <ul className="space-y-2">
                  {entry.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 bg-gradient-to-br ${entry.color}`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">
                  Importance
                </h4>
                <ul className="space-y-2">
                  {entry.importance.map((imp, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                      <span className="mt-1.5 text-ice-500">✦</span>
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setSelected(Math.max(0, selected - 1))}
                  disabled={selected === 0}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-500 hover:border-ice-400 hover:text-ice-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  ← Prev
                </button>
                <span className="text-xs text-slate-400 flex-1 text-center">
                  {selected + 1} / {timeline.length}
                </span>
                <button
                  onClick={() => setSelected(Math.min(timeline.length - 1, selected + 1))}
                  disabled={selected === timeline.length - 1}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-500 hover:border-ice-400 hover:text-ice-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
