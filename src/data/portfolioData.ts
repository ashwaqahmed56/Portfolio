export type ProjectCategory =
  | 'All'
  | 'Python & Systems'
  | 'ML & Python'
  | 'Desktop & Web'
  | 'UI/Clone';

export type WorkScope = 'all' | 'company' | 'personal';

export type VisualPreset =
  | 'tor-network'
  | 'video-player'
  | 'media-fetcher'
  | 'buglab'
  | 'stream-recon'
  | 'link-trace'
  | 'social-extract'
  | 'dmca-suite'
  | 'reelgrid'
  | 'sociowatch';

export interface ProjectItem {
  id: string;
  title: string;
  scope?: 'company' | 'personal';
  roleLabel?: string;
  impactStat?: string;
  category:
    | Exclude<ProjectCategory, 'All'>
    | 'Internal Web App'
    | 'Chrome Extension'
    | 'Desktop Utility';
  year: string;
  summary: string;
  description: string;
  architecture: string[];
  technologies: string[];
  imageAlt: string;
  visualPreset?: VisualPreset;
  sourceUrl?: string;
  featured?: boolean;
  demoType:
    | 'ml-pipeline'
    | 'calculator'
    | 'portfolio-grid'
    | 'knightbite-ui'
    | 'systems-architecture';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  highlights: string[];
  impactEvents?: string[];
}

export interface SkillDomain {
  id: string;
  name: string;
  index: string;
  summary: string;
  workflowRole: string;
  tools: string[];
  focusAreas: string[];
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export const PROFILE = {
  name: 'Ashwaq Ahmed',
  headlineRoles: [
    'Associate Developer @ CII',
    'Anti-Piracy Tooling Builder',
    'Full-Stack & Python Engineer',
    'Browser Extension Developer',
    'AI-Agentic & QA Engineer',
  ],
  tagline: 'Associate Developer at CII · Full-Stack, Extensions & AI-Agentic Coding',
  bioLead:
    'Associate Developer at Copyright Integrity International (CII) in Bengaluru (Hybrid, transitioned Sep 2026) and BCA graduate (8.93 CGPA). Built 7+ internal automation tools and browser extensions using AI-agentic coding workflows that cut repetitive manual workflows by 70–80%, alongside personal builds on GitHub.',
  aboutParagraphs: [
    "I'm an Associate Developer at Copyright Integrity International (CII) in Bengaluru, India (Hybrid), building reliable internal web dashboards, desktop utilities, and browser extensions for operational anti-piracy teams.",
    'After joining CII as a Web Search Analyst in August 2025—helping protect major broadcasts including ICC, IPL, SANZAAR, and BCB—I transitioned to Associate Developer in September 2026. Combining AI-agentic coding workflows with automated testing, the 7+ internal tools I have delivered reduced manual operational effort across daily workflows by 70–80%.',
    'Outside work, I publish personal projects on GitHub spanning network utilities, desktop media players, ML-integrated Flask apps, and clean responsive interfaces across Python, TypeScript, and modern AI coding agents.',
  ],
  motto: 'Build. Automate. Improve. Repeat.',
  degree: 'BCA — CGPA: 8.93 / 10',
  email: 'ashwaqahmed5367@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Associate Developer @ Copyright Integrity International · Hybrid',
  socials: {
    github: 'https://github.com/ashwaqahmed56',
    linkedin: 'https://www.linkedin.com/in/ashwaqahmed56/',
    email: 'mailto:ashwaqahmed5367@gmail.com',
  },
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '70–80%',
    label: 'Manual Work Reduced',
    context: 'Across CII Operational Workflows',
  },
  {
    value: '7+',
    label: 'Internal Company Tools',
    context: 'Extensions · Desktop Utilities · Web Apps',
  },
  {
    value: '6',
    label: 'Personal GitHub Builds',
    context: 'Tor Routing · Tauri 2 · ML · Web',
  },
  {
    value: '8.93',
    label: 'BCA CGPA / 10',
    context: 'Bengaluru City University · 2022–2025',
  },
];

export const MARQUEE_ITEMS_PRIMARY = [
  'Associate Developer @ CII',
  'Workflow Automation',
  '70–80% Effort Reduction',
  'Chrome Extensions (MV3)',
  'Python Desktop Utilities',
  'TypeScript & Full-Stack UI',
  'Flask & ML Web Apps',
  'Software & API Testing',
];

export const MARQUEE_ITEMS_SECONDARY = [
  '7+ Internal Anti-Piracy Tools',
  '6 Personal GitHub Projects',
  'Local-First Privacy Tooling',
  'Tauri 2 & libmpv',
  'PyTorch & OpenCV',
  'REST & WebSocket Services',
  'Structured QA & Reporting',
  'AI-Agentic Coding',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cii-associate-dev',
    period: 'Sep 2026 – Present',
    role: 'Associate Developer',
    company: 'Copyright Integrity International (CII)',
    location: 'Bengaluru, India · Hybrid',
    type: 'Full-Time Engineering · Internal Automation',
    impactEvents: ['70–80% Manual Work Saved', '7+ Internal Tools'],
    highlights: [
      'Transitioned from Web Search Analyst to Associate Developer in September 2026 to engineer internal automation software and browser tooling for CII operations.',
      'Designed and built 7+ internal tools—covering bug/release tracking, evidence organization, automated link verification, metric reporting, DMCA workflow consolidation, and status auditing.',
      'Reduced repetitive manual operational work across teams by 70–80%, replacing fragmented manual checks with unified, reliable interfaces.',
      'Leveraged AI-agentic coding workflows paired with privacy-first execution, automated testing, and structured error handling to keep internal tools dependable for daily production use.',
    ],
  },
  {
    id: 'cii-analyst',
    period: 'Aug 2025 – Sep 2026',
    role: 'Web Search Analyst',
    company: 'Copyright Integrity International (CII)',
    location: 'Bengaluru, India · Hybrid',
    type: 'Content Compliance & Analytics',
    impactEvents: ['ICC', 'IPL', 'SANZAAR', 'BCB'],
    highlights: [
      'Identified and monitored unauthorized content across social media, mobile applications, and live streaming platforms.',
      'Performed keyword-based analysis and pattern recognition to detect copyright infringements and anomalies at scale.',
      'Monitored live global sporting broadcasts to maintain strict compliance with international intellectual property regulations.',
      'Executed enforcement workflows including structured takedown requests and escalation procedures across ICC, IPL, SANZAAR, and BCB properties.',
    ],
  },
  {
    id: 'qspiders-intern',
    period: 'Jun 2025 – Mar 2026',
    role: 'Full-Stack Web Development Intern (Python)',
    company: 'QSpiders',
    location: 'Bengaluru, India · On-site',
    type: 'Full-Stack Training',
    highlights: [
      'Completed intensive full-stack development training focused on Python, HTML5, CSS3, JavaScript, and SQL.',
      'Built responsive, mobile-friendly UI projects emphasizing clean layout structuring and accessible user experience.',
      'Practiced real-world frontend and database engineering workflows with maintainable, standards-compliant code.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Williams International College, Bengaluru City University (BCU)',
  period: '2022 – 2025',
  cgpa: '8.93',
  activities: ['NSS Volunteer', 'Sports', 'Tech Club Projects'],
  coursework: [
    'Python Programming & Data Analysis',
    'Database Management Systems (SQL)',
    'Web Technologies & Frontend Architecture',
    'Software Engineering & Testing Fundamentals',
  ],
};

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'python',
    index: '01',
    name: 'Python, Desktop & Automation',
    summary:
      'Desktop utilities, workflow automation scripts, system daemons, and machine learning backends.',
    workflowRole:
      'Building portable Windows desktop utilities, background automation, and Flask ML APIs.',
    tools: [
      'Python',
      'Flask',
      'PyTorch',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Desktop UI',
      'Automation',
    ],
    focusAreas: [
      'Workflow Automation',
      'Portable Desktop Apps',
      'ML Serving',
      'System Utilities',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    name: 'Browser Extensions & Frontend UI',
    summary:
      'Local-first Chrome extensions, TypeScript interfaces, responsive web apps, and desktop UI shells.',
    workflowRole:
      'Engineering Manifest V3 extensions, responsive dashboards, and Tauri/web user interfaces.',
    tools: [
      'TypeScript',
      'JavaScript ES6+',
      'Chrome Extension',
      'HTML5',
      'CSS3',
      'Tauri 2',
      'Flexbox',
    ],
    focusAreas: [
      'Browser Extensions',
      'Responsive Interfaces',
      'Desktop UI Shells',
    ],
  },
  {
    id: 'ai-workflows',
    index: '03',
    name: 'AI-Agentic Coding & Workflows',
    summary:
      'Using AI coding agents to accelerate architecture, prototyping, debugging, and end-to-end automation.',
    workflowRole:
      'Combining AI-agentic coding workflows and structured prompt engineering with automated tests and human verification.',
    tools: [
      'AI Agentic Coding',
      'AI Coding Agents',
      'Prompt Engineering',
      'Code Automation',
      'AI-Assisted Debugging',
    ],
    focusAreas: [
      'Rapid Prototyping',
      'Workflow Automation',
      'Iterative Refactoring',
    ],
  },
  {
    id: 'sql',
    index: '04',
    name: 'SQL, Reporting & Data Analysis',
    summary:
      'Relational database querying, structured spreadsheet exports, and compliance analytics.',
    workflowRole:
      'Designing clean reporting formats, relational joins, and structured analytics workflows.',
    tools: [
      'MySQL',
      'SQL Queries',
      'Joins',
      'Pandas',
      'CSV / Spreadsheet Reporting',
    ],
    focusAreas: [
      'Relational Joins',
      'Structured Reporting',
      'Data Integrity',
    ],
  },
  {
    id: 'testing',
    index: '05',
    name: 'Software & API Testing',
    summary:
      'Automated test suites, reproducible bug reporting, and REST API contract verification.',
    workflowRole:
      'Writing automated regression checks, validating edge cases, and verifying APIs via Postman.',
    tools: [
      'Automated Tests',
      'Manual QA',
      'Test Cases',
      'Bug Reporting',
      'Postman',
      'API Testing',
    ],
    focusAreas: [
      'Regression Suites',
      'Boundary Checks',
      'REST Payload Validation',
    ],
  },
  {
    id: 'tools',
    index: '06',
    name: 'Packaging & Release Engineering',
    summary:
      'Portable single-executable builds, browser extension packaging, and clean source control.',
    workflowRole:
      'Shipping standalone Windows binaries, Android APKs, MV3 extensions, and GitHub releases.',
    tools: [
      'Git',
      'GitHub',
      'VS Code',
      'Joblib',
      'MV3 Extension',
      'yt-dlp',
      'FFmpeg',
    ],
    focusAreas: [
      'Portable Packaging',
      'Model Serialization',
      'Source Control',
    ],
  },
];

export const COMPANY_TOOLS: ProjectItem[] = [
  {
    id: 'cii-buglab',
    title: 'CII BugLab — Internal Bug & Release Tracker',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: 'Centralized team bug & release portal',
    category: 'Internal Web App',
    year: '2026',
    featured: true,
    summary:
      'Internal full-stack web dashboard enabling teams to file bug reports, track fix progress, publish release notes, and share operational announcements from one place.',
    description:
      'Built and maintained end-to-end as sole developer to unify issue triage, release visibility, and team announcements across internal applications with workspace account access control.',
    architecture: [
      'Centralized issue filing, fix status tracking, and team release notes in a single dashboard.',
      'Restricted access to verified workspace accounts with automated update notifications.',
      'Designed for fast adoption and zero manual configuration by internal operators.',
    ],
    technologies: ['Web App', 'JavaScript', 'HTML5', 'CSS3', 'Access Control'],
    imageAlt: 'CII BugLab internal issue and release tracking overview',
    visualPreset: 'buglab',
    demoType: 'systems-architecture',
  },
  {
    id: 'stream-recon',
    title: 'Stream Recon — Evidence Organizer',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: '70–80% faster evidence prep',
    category: 'Desktop Utility',
    year: '2026',
    featured: true,
    summary:
      'Standalone Windows desktop utility that automates matching, deduplicating, and organizing screenshot evidence into structured compliance albums.',
    description:
      'Created to eliminate repetitive manual folder sorting and spreadsheet entry across multi-operator evidence preparation workflows, packaged as a zero-setup portable executable.',
    architecture: [
      'Replaces manual link deduplication and screenshot sorting with one automated workflow.',
      'Supports team-wide record tracking while preventing duplicate work.',
      'Packaged as a portable Windows utility backed by automated tests.',
    ],
    technologies: ['Python', 'Desktop App', 'Automation', 'Automated Tests'],
    imageAlt: 'Stream Recon automated evidence organization overview',
    visualPreset: 'stream-recon',
    demoType: 'systems-architecture',
  },
  {
    id: 'link-trace',
    title: 'Link-Trace — Distribution Link Auditor',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: 'Automated link verification & exports',
    category: 'Chrome Extension',
    year: '2026',
    summary:
      'Local-first Chrome extension that streamlines discovery, verification, and color-coded export reporting for external distribution links.',
    description:
      'Replaced repetitive manual link checks with a dependable, privacy-focused browser workflow that generates clean, filterable reports locally without external telemetry.',
    architecture: [
      'Automates link verification into clear, color-coded reports ready for review.',
      'Includes pause/resume controls and resilient handling of unavailable pages.',
      'All processing remains local inside the browser with zero external tracking.',
    ],
    technologies: ['TypeScript', 'Chrome Extension', 'Automation', 'Automated Tests'],
    imageAlt: 'Link-Trace browser verification and reporting overview',
    visualPreset: 'link-trace',
    demoType: 'systems-architecture',
  },
  {
    id: 'socialextract-pro',
    title: 'SocialExtract Pro — Media Metric Exporter',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: '1-click spreadsheet reporting',
    category: 'Chrome Extension',
    year: '2026',
    summary:
      'Local-first browser extension capturing public post metrics across major social platforms and exporting clean, spreadsheet-ready CSV reports.',
    description:
      'Eliminated manual metric copy-pasting during media audits with a lightweight popup dashboard, pause/resume support, and clean local CSV exports.',
    architecture: [
      'Unifies multi-platform public post metric collection into a single popup workflow.',
      'Preserves progress across reloads and generates clean spreadsheet exports.',
      'Operates completely locally with minimal permissions and zero tracking.',
    ],
    technologies: ['JavaScript', 'Chrome Extension', 'CSV / Spreadsheet Reporting'],
    imageAlt: 'SocialExtract Pro browser metric exporter overview',
    visualPreset: 'social-extract',
    demoType: 'systems-architecture',
  },
  {
    id: 'dmca-automation-suite',
    title: 'DMCA Automation Suite — Unified Notice Panel',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: 'Consolidated legacy filing tools',
    category: 'Desktop Utility',
    year: '2026',
    summary:
      'Windows desktop application unifying repetitive multi-platform copyright notice workflows into a single streamlined control panel.',
    description:
      'Consolidated several disconnected legacy filing tools into one cohesive desktop interface featuring reusable presets and pre-submission input validation.',
    architecture: [
      'Replaced multiple legacy tools with one unified operator workspace.',
      'Added reusable templates and input checks to reduce manual errors.',
      'Significantly shortened turnaround time for repetitive compliance filings.',
    ],
    technologies: ['Python', 'Desktop UI', 'HTML5', 'CSS3', 'Automation'],
    imageAlt: 'DMCA Automation Suite unified control panel overview',
    visualPreset: 'dmca-suite',
    demoType: 'systems-architecture',
  },
  {
    id: 'reelgrid',
    title: 'ReelGrid — Grid Review & Media Extension',
    scope: 'company',
    roleLabel: 'Sole Developer · CII',
    impactStat: 'Faster visual grid inspection',
    category: 'Chrome Extension',
    year: '2026',
    summary:
      'Privacy-first Chrome extension enhancing social video grids with smoother review controls and visual duplicate grouping.',
    description:
      'Built as a lightweight, 100% client-side extension allowing analysts to review large video grids faster and identify repeated visuals without leaving the browser.',
    architecture: [
      'Improves visual content scanning with streamlined in-grid playback controls.',
      'Groups visually similar clips locally to accelerate manual review queues.',
      'Runs entirely client-side with zero external APIs or telemetry.',
    ],
    technologies: ['JavaScript', 'Chrome Extension', 'HTML5', 'CSS3'],
    imageAlt: 'ReelGrid visual review extension overview',
    visualPreset: 'reelgrid',
    demoType: 'systems-architecture',
  },
  {
    id: 'sociowatch',
    title: 'SocioWatch — Content Status Auditor',
    scope: 'company',
    roleLabel: 'Contributor · CII',
    impactStat: 'High-volume link status auditing',
    category: 'Desktop Utility',
    year: '2026',
    summary:
      'Desktop auditing contributor helping automate live-vs-removed status verification across major web and social links into clean CSV reports.',
    description:
      'Contributed reliability improvements, batch concurrency controls, resumable run support, and accuracy benchmarking for large-scale link auditing.',
    architecture: [
      'Automates high-volume link checks into clean ACTIVE, DOWN, and ERROR summaries.',
      'Supports resumable batch execution for large compliance audit runs.',
      'Backed by automated accuracy tests and performance benchmarks.',
    ],
    technologies: ['Python', 'Desktop App', 'Automation', 'Automated Tests'],
    imageAlt: 'SocioWatch automated link status auditor overview',
    visualPreset: 'sociowatch',
    demoType: 'systems-architecture',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Python & Systems',
  'ML & Python',
  'Desktop & Web',
  'UI/Clone',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ml-web-applications',
    title: 'ML Web Applications',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'ML & Python',
    year: '2025',
    featured: true,
    summary:
      'Built machine learning-integrated web applications using Flask for deployment, with model serialization using Joblib and Pickle.',
    description:
      'Engineered end-to-end machine learning web services bridging trained Python models with clean browser interfaces. Handled image preprocessing with OpenCV, audio feature extraction with Librosa, tabular transformations with NumPy/Pandas, and reliable serving through Flask with serialized Joblib and Pickle artifacts.',
    architecture: [
      'Input ingestion & feature normalization via OpenCV, Librosa, NumPy, and Pandas.',
      'Pre-trained PyTorch & scikit-learn models persisted with Joblib and Pickle for fast cold starts.',
      'Flask HTTP routing layer serving structured JSON predictions verified with Postman.',
    ],
    technologies: [
      'Python',
      'Flask',
      'PyTorch',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Joblib',
    ],
    imageAlt:
      'Neural network waveform and computer vision optical display for ML Web Applications',
    sourceUrl: 'https://github.com/ashwaqahmed56',
    demoType: 'ml-pipeline',
  },
  {
    id: 'porxy',
    title: 'Porxy — Rotating Tor Circuit Router',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'Python & Systems',
    year: '2026',
    summary:
      'Route Chrome, Brave, or Edge through a locally rotating Tor circuit via an MV3 browser extension, Windows tray daemon, and loopback REST/WebSocket API.',
    description:
      'Architected a local privacy routing utility pairing a Manifest V3 browser extension with a Python Windows tray daemon. Includes WebRTC and DNS leak mitigation, on-demand Tor identity rotation, and a clean loopback REST/WebSocket control interface.',
    architecture: [
      'Manifest V3 Chromium extension enforcing proxy settings and WebRTC/DNS leak protection.',
      'Python background tray daemon orchestrating local Tor circuit lifecycles and rotation.',
      'Loopback REST & WebSocket API synchronizing active circuit telemetry with the browser UI.',
    ],
    technologies: [
      'Python',
      'MV3 Extension',
      'Tor Circuit',
      'REST API',
      'WebSockets',
    ],
    imageAlt: 'Tor network circuit routing topology visualization for Porxy',
    visualPreset: 'tor-network',
    sourceUrl: 'https://github.com/ashwaqahmed56/Porxy',
    demoType: 'systems-architecture',
  },
  {
    id: 'ankyloflux',
    title: 'AnkyloFlux — Minimal libmpv Video Player',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'Desktop & Web',
    year: '2026',
    summary:
      'Fast, minimal dark-first desktop video player powered by libmpv inside a Tauri 2 shell with FFmpeg codec support, HLS/DASH streaming, and subtitle control.',
    description:
      'Designed and built a responsive desktop media player combining a crisp TypeScript interface inside Tauri 2 with hardware-accelerated libmpv playback. Ships as a single portable executable featuring full keyboard control, subtitle management, and adaptive HLS/DASH streaming.',
    architecture: [
      'Tauri 2 native desktop shell paired with libmpv for universal FFmpeg codec decoding.',
      'Keyboard-first playback transport, chapter scrubbing, and multi-track subtitle switching.',
      'HLS/DASH adaptive streaming and download support bundled into a single portable .exe.',
    ],
    technologies: ['TypeScript', 'Tauri 2', 'libmpv', 'FFmpeg', 'HLS / DASH'],
    imageAlt:
      'Minimal dark-first video player frame and audio waveform visualization for AnkyloFlux',
    visualPreset: 'video-player',
    sourceUrl: 'https://github.com/ashwaqahmed56/AnkyloFlux',
    demoType: 'systems-architecture',
  },
  {
    id: 'dinofetch',
    title: 'DinoFetch — Cross-Platform Media Downloader',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'Python & Systems',
    year: '2026',
    summary:
      'Native Windows desktop app (single .exe) and Android APK powered by Python and yt-dlp to fetch MP4 video and MP3 audio from YouTube, Instagram, and Facebook.',
    description:
      'Built a clean, zero-friction media extraction tool wrapping yt-dlp behind native Windows and Android clients. Focuses on straightforward format selection (MP4/MP3), progress tracking, and single-file distribution.',
    architecture: [
      'Python extraction core powered by yt-dlp with format and bitrate normalization.',
      'Packaged as both a standalone Windows .exe and a companion Android APK.',
      'Streamlined queue handling and error feedback for multi-platform media URLs.',
    ],
    technologies: ['Python', 'yt-dlp', 'Windows .exe', 'Android APK', 'MP4 / MP3'],
    imageAlt: 'Cross-platform media stream pipeline graphic for DinoFetch',
    visualPreset: 'media-fetcher',
    sourceUrl: 'https://github.com/ashwaqahmed56/DinoFeatch',
    demoType: 'systems-architecture',
  },
  {
    id: 'calculator-application',
    title: 'Calculator Application',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'Desktop & Web',
    year: '2025',
    summary:
      'Created a functional calculator using JavaScript with a clean, custom-designed UI for crisp everyday arithmetic operations.',
    description:
      'Built a tactile, responsive arithmetic calculator in pure JavaScript, HTML, and CSS. Focuses on zero-ambiguity state transitions, chained operations, decimal precision handling, and immediate visual feedback on every input.',
    architecture: [
      'Deterministic state machine handling chained operations, clear, backspace, and sign inversion.',
      'Keyboard-friendly button layout styled with high-contrast visual hierarchy.',
      'Safe division-by-zero protection and clean floating-point formatting.',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    imageAlt:
      'Matte black industrial precision keypad hardware visualization for Calculator Application',
    sourceUrl: 'https://github.com/ashwaqahmed56/Calculater',
    demoType: 'calculator',
  },
  {
    id: 'knight-bite-ui-clone',
    title: 'Knight Bite UI Clone',
    scope: 'personal',
    roleLabel: 'Personal Project · GitHub',
    category: 'UI/Clone',
    year: '2024',
    summary:
      'Developed a frontend UI clone focusing on layout structuring, styling, and replicating the design of the Knight Bite food ordering platform.',
    description:
      'Recreated the visual hierarchy, section rhythm, and responsive component structure of the Knight Bite late-night food delivery experience. Practiced strict Flexbox alignment, typographic contrast, and clean cross-device scaling.',
    architecture: [
      'Multi-section landing architecture built with pure CSS Flexbox and responsive media queries.',
      'High-contrast menu showcase cards with structured spacing and clear visual hierarchy.',
      'Adaptive navigation and footer layout preserving fidelity from desktop to mobile.',
    ],
    technologies: ['HTML5', 'CSS3', 'Flexbox', 'Responsive'],
    imageAlt: 'Editorial dark studio culinary showcase for Knight Bite UI Clone',
    sourceUrl: 'https://github.com/ashwaqahmed56',
    demoType: 'knightbite-ui',
  },
];
