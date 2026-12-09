// All site content lives here. Every figure is copied from the resume evidence;
// do not round, estimate or add numbers that are not in the source resume.

export const profile = {
  name: 'John Andrew Balbarosa',
  role: 'Software & AI Engineer',
  location: 'Manila, Philippines',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Manila%2C+Philippines',
  summary:
    'I build Rust, Python and TypeScript systems and measure what they do — from MCP connectors that give a team AI access to their own data, to evaluations that show which LLM prompting strategy actually works.',
  email: 'jbalbarosa15@gmail.com',
  portrait: '/portrait.jpg',
  links: {
    github: 'https://github.com/JohnAndrewBalbarosa',
    linkedin: 'https://www.linkedin.com/in/jbalbarosa/',
  },
};

export type Job = {
  role: string;
  company: string;
  meta: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: 'AI Engineer',
    company: 'Kuga Energy',
    meta: 'Part-time · Onsite',
    period: 'Oct 2026 — Present',
    points: [
      'Built and shipped LEO, an MCP connector that lets staff ask Claude about SharePoint files and CRM records, behind Microsoft Entra sign-in.',
      'Made changes safe to undo: every deploy takes an automatic backup with 5-minute rollback, and 60-second backups restored a wiped database in 40 s with 0 rows lost.',
      'Replaced full SharePoint library walks with Microsoft Graph delta queries: a full read went from ~140 s to 10.2 s (1.1 s on repeat) with identical results on 1,250 files.',
      'Ran at 99.3% success in its first 36 hours of hosted use; every action is audited and changes can be undone.',
    ],
  },
  {
    role: 'Intern',
    company: 'Symph',
    meta: 'Software engineering',
    period: 'Sep 2026 — Present',
    points: [
      'Contributed to RentCircle, a production Flutter + web rental-management app, including the environment-hardening and email-suppression changes released in v1.7.6.',
      'Built a report-only Playwright audit that records Web Vitals, axe-core accessibility (WCAG) checks and redacted interaction logs.',
    ],
  },
  {
    role: 'Co-Founder & Mathematics Instructor',
    company: 'Experimental Machines',
    meta: 'Remote',
    period: 'Jul 2026 — Present',
    points: [
      'Co-founded an on-device AI lab that ships Android apps on Google Play and open models on Hugging Face, and teach the mathematics behind its model-compression research.',
    ],
  },
];

export type Project = {
  name: string;
  blurb: string;
  metric: string;
  tech: string[];
  repo: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: 'agent-harness',
    blurb: 'Observability hub and hook middleware for AI coding agents.',
    metric: 'One Rust + SQLite process in 11 MB of RAM, answering health checks in 0.90 ms (p95); hook latency for coding agents 527–813 ms → 93–148 ms.',
    tech: ['Rust', 'Python', 'SQLite'],
    repo: 'https://github.com/JohnAndrewBalbarosa/agent-harness',
  },
  {
    name: 'NeoTerritory',
    blurb: 'C++ design-pattern analyzer — undergraduate thesis.',
    metric: 'Validated with 50 participants and 150 runs: 0.870 F1, 0.900 precision, 0.842 recall.',
    tech: ['C++', 'CMake', 'TypeScript'],
    repo: 'https://github.com/JohnAndrewBalbarosa/NeoTerritory',
    live: 'https://neoterritory.vercel.app',
  },
  {
    name: 'GabayBigkas',
    blurb: 'English-practice MVP · Agora Voice First semi-finalist.',
    metric: 'Rust API on a 512 MB VPS at 100 virtual users: 144.3 req/s, p95 86 ms, 0% errors. Built in 2 days.',
    tech: ['Rust', 'Agora RTC', 'JavaScript'],
    repo: 'https://github.com/JohnAndrewBalbarosa/GabayBigkas',
  },
  {
    name: 'iTanongMo',
    blurb: 'FOI request platform · AppBuildersPH Hackathon.',
    metric: 'Shipped in ~14 hours: a Rust/Axum API where each of 23 agencies sees only its own requests.',
    tech: ['Rust', 'Axum', 'ONNX'],
    repo: 'https://github.com/JohnAndrewBalbarosa/iTanongMo-AppBuildersPH-Hackathon',
    live: 'https://johnandrewbalbarosa.github.io/iTanongMo-AppBuildersPH-Hackathon/',
  },
  {
    name: 'LLM Prompt-Strategy Evaluation',
    blurb: 'Zero-shot vs chain-of-thought on GSM8K, fully local.',
    metric: 'Mean exact-match accuracy 50% → 67% (+17 pp) across 5 local models and 200 graded runs.',
    tech: ['Python', 'Ollama'],
    repo: 'https://github.com/JohnAndrewBalbarosa/Prompt-Engineering-for-Research-Ollama-Based',
  },
  {
    name: 'rdtii-autoextract',
    blurb: 'Model-agnostic web extraction that learns each layout once.',
    metric: 'Raw HTML reduced by 87.4–90.6%; 0 extra LLM tokens for a cached layout; modeled 773.6× fewer tokens at 100 pages.',
    tech: ['Python', 'TypeScript'],
    repo: 'https://github.com/JohnAndrewBalbarosa/rdtii-autoextract',
  },
  {
    name: 'Messenger Tasks',
    blurb: 'Headless Messenger automation CLI with approval gates.',
    metric: 'Cannot send without an approval tied to the exact message, never sends twice (SQLite ledger), and caps sends at 5 per 24 h.',
    tech: ['Rust', 'Tokio', 'SQLite'],
    repo: 'https://github.com/JohnAndrewBalbarosa/messenger',
  },
  {
    name: 'email-automation',
    blurb: 'Email middleware over Gmail, Microsoft Graph and Outlook IMAP.',
    metric: 'Works the same over Gmail, Microsoft Graph and Outlook IMAP, with draft-bound confirmation and send limits.',
    tech: ['Python', 'OAuth 2.0'],
    repo: 'https://github.com/JohnAndrewBalbarosa/email-automation',
  },
];

const VERIFY = 'https://paraverse.feutech.edu.ph/credentials/verify/';

export const deansList = [
  { term: '2T SY2025-26', level: 'Silver', url: VERIFY + 'EDITH-2605-0714-2646-F2E2' },
  { term: '3T SY2024-25', level: 'Silver', url: VERIFY + 'EDITH-2509-1014-3736-5949' },
  { term: '2T SY2024-25', level: 'Bronze', url: VERIFY + 'EDITH-2505-2112-4518-DDA7' },
  { term: '1T SY2024-25', level: 'Bronze', url: VERIFY + 'EDITH-2502-0712-1904-611B' },
  { term: '3T SY2023-24', level: 'Bronze', url: VERIFY + 'EDITH-2408-2216-0600-9D97' },
];

export const recognition = [
  { title: 'PyTorch Ambassador · Campus Labs Lead', detail: 'PyTorch Philippines at FEU Tech', when: 'Jun 2026 — Present' },
  { title: 'Website Developer', detail: 'PyTorch Philippines — 125 of 181 commits to pytorchph.github.io', when: 'Sep 2026 — Present' },
  { title: 'Agora Voice First Hackathon', detail: 'Semi-finalist with GabayBigkas', when: 'Oct 2026' },
  { title: 'iTAMATHraw 2026 Quiz Bee', detail: '2nd Place (team JUSKOPOW) · FEU Institute of Technology', when: 'Jun 2026', url: 'https://www.facebook.com/share/1Ct58rhsN6/' },
  { title: 'MATH COUNT 2024 (MTAP-TL)', detail: 'Finalist · representing FEU Institute of Technology', when: 'May 2024', url: 'https://www.facebook.com/share/p/1JNRyEbGQt/' },
];

export const certifications = [
  { name: 'IT Specialist — Python', issuer: 'Certiport, a Pearson VUE business', when: 'Jul 2025', url: 'https://www.credly.com/badges/87a4cf6a-3446-477d-8b16-d32931742bd5/public_url' },
  { name: 'PMI Project Management Ready', issuer: 'Project Management Institute', when: 'Mar 2026', url: 'https://www.credly.com/badges/5330434a-d0ac-4f40-b705-d63af9ac4b56/public_url' },
];

export const education = {
  school: 'FEU Institute of Technology',
  degree: 'BS Computer Science · Software Engineering',
  period: 'Sep 2023 — Sep 2027 (expected)',
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'Rust', 'C++', 'SQL', 'JavaScript', 'Kotlin'] },
  { group: 'AI / ML', items: ['LLM evaluation', 'MCP', 'Agent orchestration', 'Ollama', 'Embeddings', 'OCR'] },
  { group: 'Web & Platforms', items: ['React', 'Next.js', 'Vite', 'Supabase', 'Docker'] },
  { group: 'Automation', items: ['Playwright', 'Chrome extensions (MV3)', 'n8n', 'Microsoft Graph'] },
];
