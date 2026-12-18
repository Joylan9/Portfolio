// Keyword map for SEO / AEO / GEO. Used in meta keywords, JSON-LD and llms.txt.
// Visible copy uses these naturally (see site.ts / about page); never repeat them as lists in hidden text.

// 1. Name / entity searches — the #1 goal: "Joylan Dsouza" → this site.
export const NAME_KEYWORDS = [
  'Joylan Dsouza', "Joylan D'Souza", 'Joylan D Souza', 'Joylan DSouza', 'Joylan De Souza', 'Joylan',
  'Joylan9', 'Joylan Dsouza portfolio', 'Joylan Dsouza developer', 'Joylan Dsouza software engineer',
  'Joylan Dsouza full stack developer', 'Joylan Dsouza Udupi', 'Joylan Dsouza Mangalore',
  'Joylan Dsouza Canara Engineering College', 'Joylan Dsouza SoVir Technologies', 'Joylan Dsouza resume',
  'Joylan Dsouza GitHub', 'Joylan Dsouza LinkedIn', 'who is Joylan Dsouza',
];

// 1b. Nicknames, short forms, initials and common misspellings of the name.
export const ALIAS_KEYWORDS = [
  'Joy', 'Joyla', 'Joylan', 'J', 'JD', 'jd', 'DJ', 'dj', 'J Dsouza', 'J D Souza', 'Joy Dsouza', "Joy D'Souza",
  'Joyla Dsouza', 'Joylan D', 'D Joylan', 'Dsouza Joylan', "D'Souza Joylan", 'JD developer', 'JD portfolio',
  'JD software engineer', 'JD Udupi', 'Joy developer', 'Joy portfolio',
  // misspellings people type
  'Joylan Dsouja', 'Joylan Desouza', 'Joylan Dsousa', 'Joylan Souza', 'Joylon Dsouza', 'Jolan Dsouza',
  'Joylen Dsouza', 'Joyland Dsouza', 'Jaylan Dsouza', 'Joylin Dsouza', 'Joylan Dsuza', 'joylandsouza',
  'joylan dsouza', 'JOYLAN DSOUZA',
];

// 1c. Portfolio searches.
export const PORTFOLIO_KEYWORDS = [
  'portfolio', 'Joylan portfolio', 'Joylan Dsouza portfolio', 'Joy portfolio', 'JD portfolio',
  'developer portfolio', 'best developer portfolio', 'best portfolio website', 'best portfolio', 'top developer portfolio',
  'software engineer portfolio', 'best software engineer portfolio', 'full stack developer portfolio',
  'best full stack developer portfolio', 'web developer portfolio', 'best web developer portfolio',
  '3D portfolio', '3D developer portfolio', 'interactive 3D portfolio', 'Three.js portfolio',
  'React Three Fiber portfolio', 'Next.js portfolio', 'creative portfolio website', 'personal portfolio website',
  'developer portfolio India', 'portfolio website India', 'developer portfolio Karnataka', 'portfolio Udupi',
  'portfolio Mangalore', 'student developer portfolio', 'engineering student portfolio', 'online resume', 'CV website',
];

// 2. Role searches.
export const ROLE_KEYWORDS = [
  'full stack developer', 'full-stack software engineer', 'software engineer', 'web developer',
  'Next.js developer', 'React developer', 'Node.js developer', 'TypeScript developer', 'backend developer',
  'AI engineer', 'LLM developer', 'IoT developer', 'smart home developer', 'freelance web developer',
  'software developer portfolio', 'developer portfolio',
];

// 3. Local searches (role + place).
export const LOCAL_KEYWORDS = [
  'full stack developer Udupi', 'full stack developer Mangalore', 'full stack developer Mangaluru',
  'full stack developer Karnataka', 'web developer Udupi', 'web developer Mangalore', 'software engineer Udupi',
  'software engineer Mangalore', 'Next.js developer Mangalore', 'React developer Udupi', 'AI developer Karnataka',
  'web developer India',
];

// 4. Skill / technology searches.
export const TECH_KEYWORDS = [
  'TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'Express.js', 'Fastify', 'FastAPI',
  'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'Docker', 'Three.js', 'React Three Fiber', 'Home Assistant',
  'ESP32', 'WireGuard', 'RAG', 'retrieval-augmented generation', 'LLMs', 'agentic AI', 'LLaMA 3', 'JWT authentication',
  'Google OAuth', 'PWA',
];

// 5. Project / brand searches.
export const PROJECT_KEYWORDS = [
  'Isha Voltex', 'Voltex smart home', 'Isha Living', 'ishaliving.co.in', 'smart home platform',
  'Home Assistant ESP32 dashboard', 'enterprise agentic AI platform', 'RAG pipeline project',
  'SoVir Technologies', 'SoVir Technologies web portal', 'SoVir training platform', 'online examination portal',
  'GST billing software',
];

// 6. Education / organisation searches.
export const ORG_KEYWORDS = [
  'Canara Engineering College', 'Canara Engineering College Mangalore', 'Computer Science Engineering',
  'B.E. CSE', 'VTU', 'SoVir Technologies LLP', 'Sri Venkataramana PU College', 'Don Bosco School',
];

// People looking to hire a freelancer.
export const HIRE_KEYWORDS = [
  'hire Joylan Dsouza', 'hire full stack developer', 'hire full stack developer Udupi', 'hire full stack developer Mangalore',
  'hire full stack developer India', 'freelance web developer Udupi', 'freelance web developer Mangalore',
  'freelance web developer Karnataka', 'freelance full stack developer India', 'freelance Next.js developer',
  'freelance React developer', 'hire AI developer', 'hire RAG developer', 'smart home developer India',
  'Home Assistant developer', 'remote full stack developer', 'website developer near me Udupi',
];

export const ALL_KEYWORDS = [...new Set([
  ...NAME_KEYWORDS, ...HIRE_KEYWORDS, ...ALIAS_KEYWORDS, ...PORTFOLIO_KEYWORDS, ...ROLE_KEYWORDS, ...LOCAL_KEYWORDS, ...TECH_KEYWORDS, ...PROJECT_KEYWORDS, ...ORG_KEYWORDS,
])];

// Per-page subsets keep each page focused on its own intent.
export const HOME_KEYWORDS = [...new Set([...NAME_KEYWORDS, ...ALIAS_KEYWORDS, ...PORTFOLIO_KEYWORDS, ...ROLE_KEYWORDS.slice(0, 8), ...LOCAL_KEYWORDS.slice(0, 6)])];
export const ABOUT_KEYWORDS = [...NAME_KEYWORDS.slice(0, 12), ...ALIAS_KEYWORDS.slice(0, 20), ...ORG_KEYWORDS, ...LOCAL_KEYWORDS, ...TECH_KEYWORDS.slice(0, 12)];
export const PROJECTS_KEYWORDS = ['Joylan Dsouza projects', ...PROJECT_KEYWORDS, ...TECH_KEYWORDS];
