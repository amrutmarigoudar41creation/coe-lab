export type Lang = 'en' | 'kn';

const t: Record<Lang, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.collaboration': 'Collaboration',
    'nav.projects': 'Our Projects',
    'nav.applications': 'Applications',
    'nav.management': 'Management',
    'nav.contact': 'Contact',
    'nav.getInvolved': 'Get Involved',

    // Hero
    'hero.badge': 'Innovation & Research Center',
    'hero.title1': 'Centre of',
    'hero.titleHighlight': 'Excellence',
    'hero.title2': '',
    'hero.desc': 'Pioneering the future of autonomous aerial systems through cutting-edge research, industry collaboration, and next-generation technology development.',
    'hero.explore': 'Explore Research',
    'hero.viewApps': 'View Applications',
    'hero.projects': 'Projects',
    'hero.patents': 'Patents',
    'hero.industries': 'Industries',
    'hero.scroll': 'Scroll',

    // Collaboration
    'collab.badge': 'Strategic Partnership',
    'collab.title1': 'Powered by',
    'collab.titleHighlight': 'Collaboration',
    'collab.desc': 'A synergistic partnership between REC Hulkoti and Skyraft, uniting academic rigor with industry expertise to drive transformative drone technology solutions.',
    'collab.bridge': 'University-Industry Bridge',
    'collab.bridgeDesc': 'Connecting academic research with real-world industry needs for impactful innovation.',
    'collab.research': 'Research Excellence',
    'collab.researchDesc': 'Advancing drone technology through rigorous research, publications, and patents.',
    'collab.transfer': 'Technology Transfer',
    'collab.transferDesc': 'Rapidly moving innovations from the lab to production through strategic partnerships.',
    'collab.global': 'Global Network',
    'collab.globalDesc': 'Collaborating with leading institutions and organizations worldwide.',

    // Stats
    'stats.publications': 'Publications',
    'stats.researchers': 'Researchers',
    'stats.partners': 'Partners',
    'stats.patents': 'Patents',

    // Projects
    'projects.badge': 'Research & Development',
    'projects.title1': 'Our',
    'projects.titleHighlight': 'Projects',
    'projects.desc': 'From autonomous navigation to swarm intelligence, our research portfolio spans the full spectrum of drone technology innovation.',
    'projects.all': 'All',
    'projects.active': 'Active',
    'projects.completed': 'Completed',
    'projects.inReview': 'In Review',
    'projects.progress': 'Progress',
    'projects.teamMembers': 'team members',

    // Project items
    'proj.aerosense': 'AI-powered autonomous navigation system for UAVs in GPS-denied environments using visual SLAM and sensor fusion.',
    'proj.skywatch': 'Real-time aerial object detection and tracking system powered by edge-optimized deep learning models.',
    'proj.swarmcoord': 'Decentralized multi-drone coordination framework for collaborative search and rescue operations.',
    'proj.meshlink': 'Self-healing mesh network protocol for reliable drone-to-drone and drone-to-ground communication.',
    'proj.edgepilot': 'On-board inference engine running optimized neural networks for real-time decision-making without cloud dependency.',
    'proj.cropvision': 'Multispectral imaging system for crop health assessment, disease detection, and yield prediction.',
    'proj.safeskies': 'UTM-compatible traffic management system for safe integration of drones into controlled airspace.',
    'proj.trustflight': 'Compliance and certification framework accelerating regulatory approval for commercial drone operations.',

    // Applications
    'apps.badge': 'Real-World Impact',
    'apps.title1': 'About the',
    'apps.titleHighlight': 'Drone',
    'apps.desc': 'Transforming industries with autonomous aerial solutions — from agriculture to healthcare, our technology delivers measurable impact.',
    'app.agri': 'Precision Agriculture',
    'app.agriDesc': 'Crop monitoring, irrigation management, and yield optimization through aerial data analytics.',
    'app.infra': 'Infrastructure Inspection',
    'app.infraDesc': 'Automated structural assessment of bridges, towers, and industrial facilities.',
    'app.medical': 'Medical Delivery',
    'app.medicalDesc': 'Rapid delivery of medical supplies and emergency equipment to remote areas.',
    'app.survey': 'Land Surveying',
    'app.surveyDesc': 'High-resolution aerial mapping and topographic analysis for land management.',
    'app.security': 'Surveillance & Security',
    'app.securityDesc': 'Real-time monitoring and threat detection for critical infrastructure protection.',
    'app.logistics': 'Logistics & Delivery',
    'app.logisticsDesc': 'Last-mile delivery solutions with autonomous drone fleet management.',

    // Management
    'mgmt.badge': 'Leadership Team',
    'mgmt.title1': 'Our',
    'mgmt.titleHighlight': 'Management',
    'mgmt.desc': 'A dedicated team of researchers, engineers, and strategists driving innovation at the intersection of academia and industry.',

    // CTA
    'cta.title1': 'Ready to',
    'cta.titleHighlight': 'Collaborate?',
    'cta.desc': 'Join our ecosystem of innovators, researchers, and industry leaders shaping the future of autonomous aerial technology.',
    'cta.contact': 'Contact Us',
    'cta.learnMore': 'Learn More',
    'cta.papers': 'Research Papers',
    'cta.activeProjects': 'Active Projects',
    'cta.partners': 'Industry Partners',
    'cta.students': 'Students Trained',

    // Footer
    'footer.desc': 'Pioneering autonomous aerial systems through research, innovation, and strategic industry partnerships.',
    'footer.quickLinks': 'Quick Links',
    'footer.research': 'Research Areas',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.accessibility': 'Accessibility',
    'footer.rights': 'All rights reserved.',

    // Chat
    'chat.title': 'AI Assistant',
    'chat.placeholder': 'Ask about our projects...',
    'chat.welcome': 'Hi! I can answer questions about our drone research, projects, and collaborations. How can I help?',

    // Voice
    'voice.label': 'Voice Assistant',
    'voice.listening': 'Listening...',
    'voice.speak': 'Tap to speak',

    // Research areas
    'research.nav': 'Autonomous Navigation',
    'research.cv': 'Computer Vision',
    'research.swarm': 'Swarm Intelligence',
    'research.edge': 'Edge Computing',
  },

  kn: {
    // Navbar
    'nav.home': 'ಮುಖಪುಟ',
    'nav.collaboration': 'ಸಹಯೋಗ',
    'nav.projects': 'ನಮ್ಮ ಯೋಜನೆಗಳು',
    'nav.applications': 'ಅಪ್ಲಿಕೇಶನ್‌ಗಳು',
    'nav.management': 'ನಿರ್ವಹಣೆ',
    'nav.contact': 'ಸಂಪರ್ಕ',
    'nav.getInvolved': 'ಭಾಗವಹಿಸಿ',

    // Hero
    'hero.badge': 'ನಾವೀನ್ಯ ಮತ್ತು ಸಂಶೋಧನಾ ಕೇಂದ್ರ',
    'hero.title1': 'ಶ್ರೇಷ್ಠತೆಯ',
    'hero.titleHighlight': 'ಕೇಂದ್ರ',
    'hero.title2': '',
    'hero.desc': 'ಅತ್ಯಾಧುನಿಕ ಸಂಶೋಧನೆ, ಉದ್ಯಮ ಸಹಯೋಗ ಮತ್ತು ಮುಂದಿನ ಪೀಳಿಗೆಯ ತಂತ್ರಜ್ಞಾನ ಅಭಿವೃದ್ಧಿಯ ಮೂಲಕ ಸ್ವಾಯತ್ತ ವಾಯು ವ್ಯವಸ್ಥೆಗಳ ಭವಿಷ್ಯವನ್ನು ಪ್ರವರ್ತಿಸುವುದು.',
    'hero.explore': 'ಸಂಶೋಧನೆ ಅನ್ವೇಷಿಸಿ',
    'hero.viewApps': 'ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ವೀಕ್ಷಿಸಿ',
    'hero.projects': 'ಯೋಜನೆಗಳು',
    'hero.patents': 'ಪೇಟೆಂಟ್‌ಗಳು',
    'hero.industries': 'ಉದ್ಯಮಗಳು',
    'hero.scroll': 'ಸ್ಕ್ರೋಲ್',

    // Collaboration
    'collab.badge': 'ಕಾರ್ಯತಂತ್ರದ ಪಾಲುದಾರಿಕೆ',
    'collab.title1': 'ಸಹಯೋಗದಿಂದ',
    'collab.titleHighlight': 'ಚಾಲಿತ',
    'collab.desc': 'ಪರಿವರ್ತಕ ಡ್ರೋನ್ ತಂತ್ರಜ್ಞಾನ ಪರಿಹಾರಗಳನ್ನು ಚಾಲನೆ ಮಾಡಲು ಶೈಕ್ಷಣಿಕ ಕಟ್ಟುನಿಟ್ಟನ್ನು ಉದ್ಯಮ ಪರಿಣತಿಯೊಂದಿಗೆ ಒಗ್ಗೂಡಿಸುವ REC ಹುಲಕೋಟಿ ಮತ್ತು ಸ್ಕೈರಾಫ್ಟ್ ನಡುವಿನ ಸಹಕಾರಿ ಪಾಲುದಾರಿಕೆ.',
    'collab.bridge': 'ವಿಶ್ವವಿದ್ಯಾಲಯ-ಉದ್ಯಮ ಸೇತುವೆ',
    'collab.bridgeDesc': 'ಪ್ರಭಾವಶಾಲಿ ನಾವೀನ್ಯಕ್ಕಾಗಿ ಶೈಕ್ಷಣಿಕ ಸಂಶೋಧನೆಯನ್ನು ನೈಜ-ಪ್ರಪಂಚದ ಉದ್ಯಮ ಅವಶ್ಯಕತೆಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುವುದು.',
    'collab.research': 'ಸಂಶೋಧನಾ ಶ್ರೇಷ್ಠತೆ',
    'collab.researchDesc': 'ಕಟ್ಟುನಿಟ್ಟಾದ ಸಂಶೋಧನೆ, ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಪೇಟೆಂಟ್‌ಗಳ ಮೂಲಕ ಡ್ರೋನ್ ತಂತ್ರಜ್ಞಾನವನ್ನು ಮುಂದಕ್ಕೆ ತರುವುದು.',
    'collab.transfer': 'ತಂತ್ರಜ್ಞಾನ ವರ್ಗಾವಣೆ',
    'collab.transferDesc': 'ಕಾರ್ಯತಂತ್ರದ ಪಾಲುದಾರಿಕೆಗಳ ಮೂಲಕ ಪ್ರಯೋಗಾಲಯದಿಂದ ಉತ್ಪಾದನೆಗೆ ನಾವೀನ್ಯಗಳನ್ನು ವೇಗವಾಗಿ ಸ್ಥಳಾಂತರಿಸುವುದು.',
    'collab.global': 'ಜಾಗತಿಕ ಜಾಲ',
    'collab.globalDesc': 'ವಿಶ್ವದಾದ್ಯಂತ ಪ್ರಮುಖ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಸಂಘಟನೆಗಳೊಂದಿಗೆ ಸಹಯೋಗ.',

    // Stats
    'stats.publications': 'ಪ್ರಕಟಣೆಗಳು',
    'stats.researchers': 'ಸಂಶೋಧಕರು',
    'stats.partners': 'ಪಾಲುದಾರರು',
    'stats.patents': 'ಪೇಟೆಂಟ್‌ಗಳು',

    // Projects
    'projects.badge': 'ಸಂಶೋಧನೆ ಮತ್ತು ಅಭಿವೃದ್ಧಿ',
    'projects.title1': 'ನಮ್ಮ',
    'projects.titleHighlight': 'ಯೋಜನೆಗಳು',
    'projects.desc': 'ಸ್ವಾಯತ್ತ ನ್ಯಾವಿಗೇಶನ್‌ನಿಂದ ಸ್ವಾರ್ಮ್ ಬುದ್ಧಿಮತ್ತೆಯವರೆಗೆ, ನಮ್ಮ ಸಂಶೋಧನಾ ಪೋರ್ಟ್‌ಫೋಲಿಯೋ ಡ್ರೋನ್ ತಂತ್ರಜ್ಞಾನ ನಾವೀನ್ಯದ ಸಂಪೂರ್ಣ ವರ್ಣಪಟಲವನ್ನು ಒಳಗೊಂಡಿದೆ.',
    'projects.all': 'ಎಲ್ಲಾ',
    'projects.active': 'ಸಕ್ರಿಯ',
    'projects.completed': 'ಪೂರ್ಣಗೊಂಡ',
    'projects.inReview': 'ಪರಿಶೀಲನೆಯಲ್ಲಿ',
    'projects.progress': 'ಪ್ರಗತಿ',
    'projects.teamMembers': 'ತಂಡ ಸದಸ್ಯರು',

    // Project items
    'proj.aerosense': 'ದೃಶ್ಯ SLAM ಮತ್ತು ಸೆನ್ಸಾರ್ ಫ್ಯೂಶನ್ ಬಳಸಿ GPS-ನಿರಾಕರಿತ ವಾತಾವರಣದಲ್ಲಿ UAVಗಳಿಗಾಗಿ AI-ಚಾಲಿತ ಸ್ವಾಯತ್ತ ನ್ಯಾವಿಗೇಶನ್ ವ್ಯವಸ್ಥೆ.',
    'proj.skywatch': 'ಅಂಚು-ಉತ್ತಮಗೊಳಿಸಿದ ಡೀಪ್ ಲರ್ನಿಂಗ್ ಮಾದರಿಗಳಿಂದ ಚಾಲಿತ ನೈಜ-ಸಮಯ ವೈಮಾನಿಕ ವಸ್ತು ಪತ್ತೆ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ ವ್ಯವಸ್ಥೆ.',
    'proj.swarmcoord': 'ಸಹಕಾರಿ ಹುಡುಕಾಟ ಮತ್ತು ರಕ್ಷಣಾ ಕಾರ್ಯಾಚರಣೆಗಾಗಿ ವಿಕೇಂದ್ರೀಕೃತ ಬಹು-ಡ್ರೋನ್ ಸಂಯೋಜನಾ ಚೌಕಟ್ಟು.',
    'proj.meshlink': 'ವಿಶ್ವಾಸಾರ್ಹ ಡ್ರೋನ್-ಟು-ಡ್ರೋನ್ ಮತ್ತು ಡ್ರೋನ್-ಟು-ಗ್ರೌಂಡ್ ಸಂವಹನಕ್ಕಾಗಿ ಸ್ವಯಂ-ಚೇತರಿಕೆ ಮೆಶ್ ನೆಟ್‌ವರ್ಕ್ ಪ್ರೋಟೋಕಾಲ್.',
    'proj.edgepilot': 'ಕ್ಲೌಡ್ ಅವಲಂಬಣೆಯಿಲ್ಲದೆ ನೈಜ-ಸಮಯ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವಿಕೆಗಾಗಿ ಉತ್ತಮಗೊಳಿಸಿದ ನರ ಜಾಲಗಳನ್ನು ಚಲಾಯಿಸುವ ಆನ್-ಬೋರ್ಡ್ ಇನ್ಫರೆನ್ಸ್ ಎಂಜಿನ್.',
    'proj.cropvision': 'ಬೆಳೆ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನ, ರೋಗ ಪತ್ತೆ ಮತ್ತು ಇಳುವರಿ ಊಹಕ್ಕಾಗಿ ಬಹುವರ್ಣಪಟಲ ಇಮೇಜಿಂಗ್ ವ್ಯವಸ್ಥೆ.',
    'proj.safeskies': 'ನಿಯಂತ್ರಿತ ಆಕಾಶ ಪ್ರದೇಶಕ್ಕೆ ಡ್ರೋನ್‌ಗಳ ಸುರಕ್ಷಿತ ಏಕೀಕರಣಕ್ಕಾಗಿ UTM-ಹೊಂದಾಣಿಕೆಯ ಟ್ರಾಫಿಕ್ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ.',
    'proj.trustflight': 'ವಾಣಿಜ್ಯ ಡ್ರೋನ್ ಕಾರ್ಯಾಚರಣೆಗಳಿಗಾಗಿ ನಿಯಂತ್ರಕ ಅನುಮೋದನೆಯನ್ನು ವೇಗಗೊಳಿಸುವ ಅನುಸರಣೆ ಮತ್ತು ಪ್ರಮಾಣೀಕರಣ ಚೌಕಟ್ಟು.',

    // Applications
    'apps.badge': 'ನೈಜ-ಪ್ರಪಂಚದ ಪ್ರಭಾವ',
    'apps.title1': 'ಡ್ರೋನ್ ಬಗ್ಗೆ',
    'apps.titleHighlight': 'ಮಾಹಿತಿ',
    'apps.desc': 'ಕೃಷಿಯಿಂದ ಆರೋಗ್ಯ ರಕ್ಷಣೆಯವರೆಗೆ, ಸ್ವಾಯತ್ತ ವೈಮಾನಿಕ ಪರಿಹಾರಗಳೊಂದಿಗೆ ಉದ್ಯಮಗಳನ್ನು ಪರಿವರ್ತಿಸುವುದು.',
    'app.agri': 'ನಿಖರ ಕೃಷಿ',
    'app.agriDesc': 'ವೈಮಾನಿಕ ಡೇಟಾ ವಿಶ್ಲೇಷಣೆ ಮೂಲಕ ಬೆಳೆ ಮೇಲ್ವಿಚಾರಣೆ, ನೀರಾವರಿ ನಿರ್ವಹಣೆ ಮತ್ತು ಇಳುವರಿ ಉತ್ತಮಗೊಳಿಸುವಿಕೆ.',
    'app.infra': 'ಮೂಲಸೌಕರ್ಯ ತಪಾಸಣೆ',
    'app.infraDesc': 'ಸೇತುವೆಗಳು, ಗೋಪುರಗಳು ಮತ್ತು ಕೈಗಾರಿಕಾ ಸೌಕರ್ಯಗಳ ಸ್ವಯಂಚಾಲಿತ ರಚನಾತ್ಮಕ ಮೌಲ್ಯಮಾಪನ.',
    'app.medical': 'ವೈದ್ಯಕೀಯ ವಿತರಣೆ',
    'app.medicalDesc': 'ದೂರದ ಪ್ರದೇಶಗಳಿಗೆ ವೈದ್ಯಕೀಯ ಪೂರೈಕೆಗಳು ಮತ್ತು ತುರ್ತು ಸಲಕರಣೆಗಳ ತ್ವರಿತ ವಿತರಣೆ.',
    'app.survey': 'ಭೂ ಸರ್ವೇಕ್ಷಣೆ',
    'app.surveyDesc': 'ಭೂ ನಿರ್ವಹಣೆಗಾಗಿ ಹೆಚ್ಚಿನ-ರೆಸಲ್ಯೂಶನ್ ವೈಮಾನಿಕ ಮಾಪನ ಮತ್ತು ಸ್ಥಲಾಕೃತಿ ವಿಶ್ಲೇಷಣೆ.',
    'app.security': 'ಕಣ್ಗಾವಲು ಮತ್ತು ಭದ್ರತೆ',
    'app.securityDesc': 'ಮಹತ್ವದ ಮೂಲಸೌಕರ್ಯ ರಕ್ಷಣೆಗಾಗಿ ನೈಜ-ಸಮಯ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಬೆದರಿಕೆ ಪತ್ತೆ.',
    'app.logistics': 'ರವಾನೆ ಮತ್ತು ವಿತರಣೆ',
    'app.logisticsDesc': 'ಸ್ವಾಯತ್ತ ಡ್ರೋನ್ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆಯೊಂದಿಗೆ ಕೊನೆಯ-ಮೈಲಿ ವಿತರಣಾ ಪರಿಹಾರಗಳು.',

    // Management
    'mgmt.badge': 'ನಾಯಕತ್ವ ತಂಡ',
    'mgmt.title1': 'ನಮ್ಮ',
    'mgmt.titleHighlight': 'ನಿರ್ವಹಣೆ',
    'mgmt.desc': 'ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಉದ್ಯಮದ ಚೌಕಟ್ಟಿನಲ್ಲಿ ನಾವೀನ್ಯವನ್ನು ಚಾಲಿಸುವ ಸಂಶೋಧಕರು, ಎಂಜಿನಿಯರ್‌ಗಳು ಮತ್ತು ಕಾರ್ಯತಂತ್ರಜ್ಞರ ಸಮರ್ಪಿತ ತಂಡ.',

    // CTA
    'cta.title1': 'ಸಹಯೋಗಿಸಲು',
    'cta.titleHighlight': 'ಸಿದ್ಧರಿದ್ದೀರಾ?',
    'cta.desc': 'ಸ್ವಾಯತ್ತ ವೈಮಾನಿಕ ತಂತ್ರಜ್ಞಾನದ ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸುವ ನಾವೀನ್ಯಕಾರರು, ಸಂಶೋಧಕರು ಮತ್ತು ಉದ್ಯಮ ನಾಯಕರ ನಮ್ಮ ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಸೇರಿ.',
    'cta.contact': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
    'cta.learnMore': 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
    'cta.papers': 'ಸಂಶೋಧನಾ ಪ್ರಬಂಧಗಳು',
    'cta.activeProjects': 'ಸಕ್ರಿಯ ಯೋಜನೆಗಳು',
    'cta.partners': 'ಉದ್ಯಮ ಪಾಲುದಾರರು',
    'cta.students': 'ತರಬೇತಿ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿಗಳು',

    // Footer
    'footer.desc': 'ಸಂಶೋಧನೆ, ನಾವೀನ್ಯ ಮತ್ತು ಕಾರ್ಯತಂತ್ರದ ಉದ್ಯಮ ಪಾಲುದಾರಿಕೆಗಳ ಮೂಲಕ ಸ್ವಾಯತ್ತ ವೈಮಾನಿಕ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಪ್ರವರ್ತಿಸುವುದು.',
    'footer.quickLinks': 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
    'footer.research': 'ಸಂಶೋಧನಾ ಕ್ಷೇತ್ರಗಳು',
    'footer.contact': 'ಸಂಪರ್ಕ',
    'footer.privacy': 'ಗೌಪ್ಯತಾ ನೀತಿ',
    'footer.terms': 'ಬಳಕೆಯ ನಿಯಮಗಳು',
    'footer.accessibility': 'ಪ್ರವೇಶಿಸುವಿಕೆ',
    'footer.rights': 'ಎಲ್ಲ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',

    // Chat
    'chat.title': 'AI ಸಹಾಯಕ',
    'chat.placeholder': 'ನಮ್ಮ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...',
    'chat.welcome': 'ನಮಸ್ಕಾರ! ನಮ್ಮ ಡ್ರೋನ್ ಸಂಶೋಧನೆ, ಯೋಜನೆಗಳು ಮತ್ತು ಸಹಯೋಗಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',

    // Voice
    'voice.label': 'ಧ್ವನಿ ಸಹಾಯಕ',
    'voice.listening': 'ಆಲಿಸುತ್ತಿದೆ...',
    'voice.speak': 'ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',

    // Research areas
    'research.nav': 'ಸ್ವಾಯತ್ತ ನ್ಯಾವಿಗೇಶನ್',
    'research.cv': 'ಕಂಪ್ಯೂಟರ್ ವಿಷನ್',
    'research.swarm': 'ಸ್ವಾರ್ಮ್ ಬುದ್ಧಿಮತ್ತೆ',
    'research.edge': 'ಎಡ್ಜ್ ಕಂಪ್ಯೂಟಿಂಗ್',
  },
};

export function useT(lang: Lang) {
  return (key: string): string => t[lang][key] ?? key;
}

export default t;
