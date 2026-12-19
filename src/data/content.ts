/* ============================================================
   CONTENT — every word on the site, sourced from the resume.
   Sections read from here so copy stays consistent and stays
   editable in one place.
   ============================================================ */

export const profile = {
  name: 'Ankit Bhaumik',
  first: 'Ankit',
  last: 'Bhaumik',
  roles: ['AI Researcher', 'ML Engineer', 'Fractional CTO'],
  location: 'Chennai, India',
  email: 'ankitbhaumik23@gmail.com',
  phone: '+91 76026 38655',
  github: 'https://github.com/Ankitbhaumik916',
  githubHandle: 'Ankitbhaumik916',
  linkedin: 'https://www.linkedin.com/in/ankit-bhaumik-92740a294',
  linkedinHandle: 'ankit-bhaumik',
  resume: '/Ankit_Bhaumik_Resume.docx',
  thesis:
    'I build machine learning systems that can explain themselves, and ship them all the way to production.',
  intro:
    'B.Tech AI student at SRM, research intern at Jadavpur University’s CMATER Lab, and Fractional CTO at a DPIIT-recognised forensic-tech startup. My work sits where deep learning, reinforcement learning, and explainability meet real clinical and legal decisions.',
} as const;

/* Every "email me" link on the page points at Gmail's compose window
   rather than a mailto:, which silently does nothing for visitors with
   no desktop mail client configured. Opens the Gmail app on mobile. */
export const mailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  profile.email,
)}`;

/* Numbers pulled straight from the research and the record. Used by the
   hero ticker and again on the research board, so they live here once. */
export const metrics = [
  { value: '9.33', unit: '/ 10', label: 'CGPA', note: 'B.Tech AI, 6th sem' },
  { value: '0.624', unit: 'HR@10', label: 'Recommender accuracy', note: 'MealRec, leave-one-out' },
  { value: '9,254', unit: 'records', label: 'NHANES cohort', note: '2017–18 clinical data' },
  { value: '01', unit: 'Springer LNCS', label: 'Publication', note: 'COMSYS 2026' },
] as const;

export const marquee = [
  'Explainable AI',
  'Neural Collaborative Filtering',
  'Reinforcement Learning',
  'Recommender Systems',
  'Computer Vision',
  'Technical Strategy',
  'Full-Stack ML',
] as const;

export const pillars = [
  {
    id: 'research',
    title: 'Research',
    body: 'Explainable recommendation under real clinical constraints: NCF preference models, PPO agents, SHAP and LIME attributions, counterfactuals.',
    tags: ['XAI', 'NCF', 'PPO'],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    body: 'The model is a third of the job. FastAPI microservices, Node/Express/Prisma backends, React frontends, and Android in Kotlin and Compose.',
    tags: ['FastAPI', 'React', 'Kotlin'],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    body: 'Owning technology direction at ForensiLabs: stack selection, security protocols, engineering standards, and the roadmap for a product suite.',
    tags: ['Architecture', 'Security', 'Roadmap'],
  },
] as const;

export const education = [
  {
    school: 'SRM Institute of Science and Technology',
    qualification: 'B.Tech, Artificial Intelligence',
    period: '2023 to Present',
    result: 'CGPA 9.33',
    note: 'Merit-Based Scholarship, 2024',
  },
  {
    school: 'Durgapur Public School (CBSE)',
    qualification: 'Class XII · Class X',
    period: '2021 to 2023',
    result: '85.6% · 97.6%',
    note: 'Higher secondary and secondary',
  },
] as const;

export type Role = {
  company: string;
  sub?: string;
  title: string;
  period: string;
  status: 'current' | 'past';
  context?: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: 'ForensiLabs',
    sub: 'Unit of Forensibus',
    title: 'Fractional Chief Technology Officer',
    period: 'Jun 2026 to Present',
    status: 'current',
    context: 'DPIIT-recognised, ISO-certified legal-tech startup in forensic investigation.',
    points: [
      'Leading end-to-end architecture and deployment of a CNN-based signature authentication system and a no-code forensic case management platform, reporting directly to the Founders and CEO.',
      'Defining technology strategy, stack selection, security protocols, and engineering standards for the core product suite.',
      'Engaged under a signed Fractional CTO agreement with 1% ESOP (36-month vest, 6-month cliff), reflecting full strategic ownership of the company’s technology direction.',
    ],
    stack: ['CNN', 'Architecture', 'Security', 'Product Strategy'],
  },
  {
    company: 'CMATER Lab, Jadavpur University',
    sub: 'under Prof. D. Bhattacharjee',
    title: 'Research Intern',
    period: 'Oct 2025 to Feb 2026',
    status: 'past',
    points: [
      'Built an explainable diet recommendation system combining Neural Collaborative Filtering, PPO-based Reinforcement Learning, and XAI (SHAP, LIME, counterfactuals) grounded in NHANES 2017–18 clinical data across 9,254 records.',
      'Achieved HR@10 = 0.624 and NDCG@10 = 0.388 on MealRec (1,575 users, 7,280 recipes) under corrected leave-one-out evaluation; the RL agent reduced calorie deviation to 114.7 kcal with the lowest sugar output across all baselines.',
      'Deployed as a full-stack application: FastAPI ML microservice, Node/Express/Prisma backend, and a React frontend with a real-time feedback loop.',
    ],
    stack: ['PyTorch', 'Stable-Baselines3', 'SHAP', 'LIME', 'FastAPI'],
  },
  {
    company: 'Amdox Technologies',
    title: 'Data Science Intern',
    period: 'Nov 2025 to Feb 2026',
    status: 'past',
    points: [
      'Performed data cleaning, trend analysis, and KPI extraction across client datasets using Python and SQL.',
      'Built a sentiment-aware task manager with stress scoring and team efficiency dashboards, plus a decision-support chatbot with integrated sentiment analysis.',
    ],
    stack: ['Python', 'SQL', 'NLP', 'Dashboards'],
  },
  {
    company: 'SRM Institute of Science and Technology',
    sub: 'under Dr. C. Amuthadevi',
    title: 'Research Project Member',
    period: '2023 to Jul 2025',
    status: 'past',
    points: [
      'Contributed to BioLens, an AI health tracker integrating computer vision for food recognition, e-bill reading, and SMS-based dietary tracking across 5,000+ grocery items.',
      'Contributed to AI-Mirah, an intelligent fashion recommendation system combining behaviour analysis with cross-platform Android and Kotlin development.',
    ],
    stack: ['OpenCV', 'YOLOv5', 'Kotlin', 'Recommenders'],
  },
];

export const publication = {
  title:
    'Explainable Deep Learning Framework for Dynamic Diet Recommendation Based on Activity and Health Data',
  authors: 'A. Bhaumik, D. Bhattacharjee',
  venue: 'COMSYS 2026, 7th International Conference on Frontiers in Computing and Systems',
  publisher: 'Springer LNCS',
  status: 'Accepted & presented',
  note: 'Proceedings pending Springer LTP clearance.',
} as const;

/* Benchmark readout from the NCF22 evaluation. `bar` is a 0–1 meter fill.
   Higher always reads as better on a meter, so deviation-style metrics
   (calories, sugar) carry an inverted fill rather than their raw value. */
export const benchmarks = [
  { metric: 'HR@10', value: '0.624', bar: 0.624, detail: 'Hit rate, corrected leave-one-out' },
  { metric: 'NDCG@10', value: '0.388', bar: 0.388, detail: 'Ranking quality' },
  { metric: 'Calorie deviation', value: '114.7 kcal', bar: 0.82, detail: 'PPO agent vs. target intake' },
  { metric: 'Sugar output', value: '7.7 g', bar: 0.93, detail: 'Lowest across all baselines' },
] as const;

export const researchCorpus = [
  { k: 'NHANES 2017–18', v: '9,254 records' },
  { k: 'MealRec users', v: '1,575' },
  { k: 'MealRec recipes', v: '7,280' },
  { k: 'Fusion weight', v: '0.8 NCF / 0.2 nutrition' },
] as const;

export type Project = {
  id: string;
  title: string;
  eyebrow: string;
  year: string;
  description: string;
  detail: string;
  tech: string[];
  video: string;
  /** First frame, shown until the video plays. */
  poster: string;
  tone: 'dark' | 'light';
  /* Public deployment. Cards with an href become links; the rest stay
     as plain articles. */
  href?: string;
};

/* Card footage is self-hosted: square 1080p crops of the originals, sized
   for the cards (14 MB for all six, down from 104 MB). */
export const projects: Project[] = [
  {
    id: 'ncf22',
    title: 'NCF22',
    eyebrow: 'Health AI / Research',
    year: '2026',
    description:
      'Production-grade explainable diet recommendation: an NCF preference model, a PPO agent with protein-adequacy and diversity objectives, and SHAP/LIME attribution over NHANES health profiles.',
    detail: 'HR@10 0.624 · 114.7 kcal deviation · 7.7g sugar',
    tech: ['PyTorch', 'PPO', 'SHAP', 'FastAPI', 'React'],
    video: '/media/work/ncf22.mp4',
    poster: '/media/work/ncf22.jpg',
    tone: 'dark',
  },
  {
    id: 'crowdcast',
    title: 'CrowdCast',
    eyebrow: 'Market Intelligence',
    year: '2026',
    description:
      'Full-stack market-entry intelligence that aggregates SerpAPI, NewsAPI, and Google Trends, runs LLM reasoning through Gemini, and returns a structured Go / Conditional Go / No-Go verdict.',
    detail: 'Market Demand Score for expansion decisions',
    tech: ['React 19', 'FastAPI', 'Supabase', 'Gemini'],
    video: '/media/work/crowdcast.mp4',
    poster: '/media/work/crowdcast.jpg',
    tone: 'dark',
    href: 'https://local-launch-frontend-folder.vercel.app/',
  },
  {
    id: 'biolens',
    title: 'BioLens',
    eyebrow: 'Computer Vision / Health',
    year: '2025',
    description:
      'Calorie monitoring that removes manual logging: computer vision for food recognition, automated e-bill reading, and SMS-based grocery tracking through a classification pipeline.',
    detail: '5,000+ grocery items classified',
    tech: ['OpenCV', 'YOLOv5', 'Android', 'Python'],
    video: '/media/work/biolens.mp4',
    poster: '/media/work/biolens.jpg',
    tone: 'light',
  },
  {
    id: 'glyph',
    title: 'Glyph',
    eyebrow: 'ForensiLabs / Signature Auth',
    year: '2026',
    description:
      'Is this signature really theirs? A Siamese CNN compares a known-genuine signature with a questioned one and returns a yes, a no, or an honest not sure, alongside the cleaned-up image it actually judged.',
    detail: 'EER 0.17 · same hand, different hand, or not sure',
    tech: ['Siamese CNN', 'Contrastive loss', 'CEDAR · BHSig260', 'Python'],
    video: '/media/work/glyph.mp4',
    poster: '/media/work/glyph.jpg',
    tone: 'dark',
    href: 'https://glyph-lac-alpha.vercel.app/',
  },
  {
    id: 'cloudkitchen',
    title: 'Cloud Kitchen DSS',
    eyebrow: 'Analytics / Operations',
    year: '2025',
    description:
      'Real-time decision support for cloud kitchen operations: AI-generated insights, voice-enabled queries, automated summaries, and dashboards over orders, revenue, and customer performance.',
    detail: 'Voice queries · automated summaries',
    tech: ['Node.js', 'SQL', 'Analytics', 'LLM'],
    video: '/media/work/cloudkitchen.mp4',
    poster: '/media/work/cloudkitchen.jpg',
    tone: 'light',
  },
  {
    id: 'forensibus',
    title: 'Forensibus',
    eyebrow: 'ForensiLabs / Case Platform',
    year: '2026',
    description:
      'Case intelligence built to adapt: a no-code forensic case management platform where one configurable engine covers fire, burglary, and questioned-document work, with case tracking, evidence chain, and reporting.',
    detail: 'One engine · every case type',
    tech: ['No-code config', 'Case tracking', 'Evidence chain', 'Reporting'],
    video: '/media/work/forensibus.mp4',
    poster: '/media/work/forensibus.jpg',
    tone: 'dark',
    href: 'https://case-deben-na.vercel.app/',
  },
];

export const skillGroups = [
  {
    label: 'Languages',
    items: ['Python', 'C', 'C++', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'Kotlin'],
  },
  {
    label: 'ML & Research',
    items: ['PyTorch', 'TensorFlow', 'Stable-Baselines3', 'SHAP', 'LIME', 'OpenCV', 'YOLOv5', 'Pandas'],
  },
  {
    label: 'Backend & Data',
    items: ['FastAPI', 'Node.js', 'Express', 'Prisma ORM', 'Supabase', 'REST APIs', 'Flask', 'SQL'],
  },
  {
    label: 'Product & Systems',
    items: ['React', 'Jetpack Compose', 'Raspberry Pi', 'Git', 'Excel', 'Android Studio'],
  },
  {
    label: 'Methods',
    items: [
      'Neural Collaborative Filtering',
      'Reinforcement Learning',
      'Explainable AI',
      'Recommender Systems',
      'Data Analysis',
    ],
  },
] as const;

export const achievements = [
  { title: 'Merit-Based Scholarship', org: 'SRMIST', year: '2024' },
  { title: 'Top 4 Team, Ossom Hacks', org: 'GitHub SRMIST', year: '' },
  { title: 'Top 10 Finalist, HackRush 2.0', org: 'SRMIST', year: '' },
  { title: 'University Round Finalist, Smart India Hackathon', org: 'SIH', year: '2023 & 2025' },
  { title: 'Winner, Coding Challenge', org: 'HackerRank', year: '' },
] as const;

export const certifications = [
  { name: 'Python, C++', org: 'Udemy' },
  { name: 'DBMS, DAA, Java', org: 'NPTEL' },
] as const;

export const interests = {
  languages: ['English', 'Hindi', 'Bengali', 'Japanese (basic)'],
  pursuits: [
    'AI for business analysis',
    'Tech entrepreneurship',
    'Investing',
    'Photography',
    'Videography',
    'Sketching',
  ],
} as const;

/* Section registry — drives the nav, the index rail, and scroll-spy.
   Adding a section here wires it into all three at once. */
export const sections = [
  { id: 'top', index: '00', label: 'Index', nav: false },
  { id: 'profile', index: '01', label: 'Profile', nav: true },
  { id: 'experience', index: '02', label: 'Experience', nav: true },
  { id: 'research', index: '03', label: 'Research', nav: true },
  { id: 'work', index: '04', label: 'Work', nav: true },
  { id: 'capabilities', index: '05', label: 'Toolkit', nav: true },
  { id: 'contact', index: '06', label: 'Contact', nav: true },
] as const;
