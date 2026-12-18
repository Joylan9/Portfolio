// Single source of truth for SEO: pages, metadata, sitemap, llms.txt and JSON-LD all read from here.
import { FOOTER_LINKS } from "../constants/footer";
import { PROJECTS } from "../constants/projects";
import { Project } from "../types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joylan.dpdns.org').replace(/\/$/, '');

// Bump this when the content changes; used for sitemap lastModified and "Updated" dates.
export const CONTENT_UPDATED = '2026-12-18';

export const RESUME_PATH = '/Joylan_Dsouza_Resume.pdf';

export const PERSON = {
  name: 'Joylan Dsouza',
  alternateNames: ["Joylan D'Souza", 'Joylan D Souza', 'Joylan DSouza', 'Joylan De Souza', 'Joy Dsouza', 'Joyla', 'Joy', 'JD', 'Joylan9'],
  nicknames: ['Joy', 'Joyla', 'JD'],
  disambiguation:
    'Joylan Dsouza (GitHub: Joylan9) — full-stack software engineer from Udupi, Karnataka; Canara Engineering College CSE graduate; builder of the Isha · Voltex smart-home platform.',
  jobTitle: 'Full-Stack Software Engineer',
  tagline: 'Full-Stack Software Engineer in Udupi & Mangalore, Karnataka',
  locality: 'Udupi',
  region: 'Karnataka',
  country: 'IN',
  areas: ['Udupi', 'Mangalore', 'Karnataka', 'India'],
  summary:
    'Joylan Dsouza is a full-stack software engineer from Udupi, Karnataka, India. He builds production web applications, smart-home platforms and AI systems with TypeScript, React, Next.js, Node.js, Fastify, FastAPI, PostgreSQL, MongoDB and Redis. He studied Computer Science & Engineering at Canara Engineering College, Mangalore, and worked as a Web Developer Intern at SoVir Technologies LLP.',
  education: {
    name: 'Canara Engineering College',
    city: 'Mangalore',
    degree: 'B.E. in Computer Science & Engineering',
    years: '2022–2026',
    grade: 'CGPA 8.14',
  },
  work: {
    name: 'SoVir Technologies LLP',
    url: 'https://www.sovirtechnologies.in/',
    role: 'Web Developer Intern',
    year: '2025',
  },
  skills: [
    'TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'Express.js', 'Fastify',
    'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'Docker', 'Three.js',
    'Home Assistant', 'ESP32', 'RAG', 'LLMs', 'Agentic AI',
  ],
  certifications: [
    { name: 'Claude Code in Action', issuer: 'Anthropic', year: '2026' },
    { name: 'Google AI Essentials', issuer: 'Google', year: '2025' },
  ],
  sameAs: FOOTER_LINKS.filter((l) => l.url.startsWith('http')).map((l) => l.url.split('?')[0]),
  links: FOOTER_LINKS.filter((l) => l.url.startsWith('http')).map((l) => ({ name: l.name, url: l.url.split('?')[0] })),
};

// What Joylan does, phrased the way people search for it.
export const SERVICES = [
  {
    title: 'Full-stack web development',
    text: 'Production web apps with Next.js, React, TypeScript and Node.js (Express, Fastify), from database design in PostgreSQL or MongoDB to deployment.',
  },
  {
    title: 'AI & LLM applications',
    text: 'Agentic AI backends, RAG pipelines with sentence-transformer embeddings, tool routing and local LLMs such as LLaMA 3, served with FastAPI and Docker.',
  },
  {
    title: 'Smart home & IoT',
    text: 'Real-time smart-home control with Home Assistant, ESP32 devices, WebSockets, Redis and private WireGuard networking, as in the Isha · Voltex platform.',
  },
  {
    title: 'Business portals & dashboards',
    text: 'Admin portals, role-based dashboards, JWT and Google OAuth sign-in, exam engines and GST billing, like the systems built for SoVir Technologies.',
  },
];

// Freelance questions, shown on /hire and folded into the main FAQ.
export const HIRE_FAQ = [
  {
    q: 'Is Joylan Dsouza available for freelance work?',
    a: `Yes. ${PERSON.name} is open for freelance projects now: websites, web apps, AI integrations and smart-home / IoT systems. Send the project details through the form at ${SITE_URL}/hire.`,
  },
  {
    q: 'How fast does Joylan reply to project enquiries?',
    a: 'Joylan replies to every project enquiry within 24 hours.',
  },
  {
    q: 'Does Joylan Dsouza work remotely?',
    a: 'Yes. He is based in Udupi, Karnataka, India and works remotely with clients worldwide.',
  },
  {
    q: 'What can I hire Joylan Dsouza to build?',
    a: 'Full-stack websites and web apps (Next.js, React, Node.js, PostgreSQL), AI features such as RAG and agentic workflows over your own data, business portals and dashboards, and smart-home / IoT control with Home Assistant and ESP32.',
  },
];

export const FAQ = [
  {
    q: 'Who is Joylan Dsouza?',
    a: `${PERSON.name} is a full-stack software engineer based in Udupi, Karnataka, India. He graduated in Computer Science & Engineering from Canara Engineering College, Mangalore, and builds web platforms, smart-home systems and AI applications.`,
  },
  {
    q: 'What does Joylan Dsouza build?',
    a: 'He builds full-stack web apps with Next.js, React, Node.js and PostgreSQL, including the Isha · Voltex smart-home platform, the SoVir Technologies web portal and an enterprise agentic AI platform with a RAG pipeline.',
  },
  {
    q: 'Where is Joylan Dsouza based?',
    a: 'Joylan Dsouza is based in Udupi and Mangalore (Mangaluru), Karnataka, India. He works as a full-stack software engineer on web, AI and smart-home projects.',
  },
  {
    q: 'What technologies does Joylan Dsouza use?',
    a: 'TypeScript, React, Next.js, Node.js, Express.js, Fastify, FastAPI and Python on the application side; PostgreSQL, MongoDB and Redis for data; Docker, WebSockets, Home Assistant and ESP32 for infrastructure and IoT; and RAG pipelines and LLMs for AI.',
  },
  {
    q: 'Where did Joylan Dsouza study?',
    a: 'Joylan Dsouza studied B.E. in Computer Science & Engineering at Canara Engineering College, Mangalore (2022–2026) with a CGPA of 8.14. Before that he attended Sri Venkataramana PU College (PCMC) and Don Bosco School.',
  },
  {
    q: 'Where has Joylan Dsouza worked?',
    a: 'Joylan Dsouza worked as a Web Developer Intern at SoVir Technologies LLP in 2025, building full-stack web applications including the company web portal.',
  },
  {
    q: 'Who built the Isha · Voltex smart home platform?',
    a: 'Joylan Dsouza built Isha · Voltex (ishaliving.co.in) in 2026: a multi-home smart-home PWA for live control of lights, fans and AC through Home Assistant and ESP32, with Next.js 16, Fastify 5, PostgreSQL, Redis and WebSockets.',
  },
  {
    q: 'Who is JD (Joy) Dsouza, the developer?',
    a: 'JD, Joy and Joyla are short names for Joylan Dsouza, the full-stack software engineer from Udupi, Karnataka (GitHub: Joylan9) who built the Isha · Voltex smart-home platform.',
  },
  HIRE_FAQ[0],
  {
    q: 'How can I contact Joylan Dsouza?',
    a: `Use the project form at ${SITE_URL}/hire, connect on LinkedIn, see his code on GitHub (Joylan9) or download his resume from ${SITE_URL}${RESUME_PATH}.`,
  },
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[·']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export type ProjectEntry = Project & { slug: string; path: string };

export const PROJECT_ENTRIES: ProjectEntry[] = PROJECTS.map((p) => {
  const slug = slugify(p.title);
  return { ...p, slug, path: `/projects/${slug}` };
});

export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '' : path}`;
