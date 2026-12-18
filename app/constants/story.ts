/**
 * Story chapters shown on the homepage scroll, between the window scene and
 * EXPERIENCE. The 3D scene, SeoContent and llms.txt all read these words, so
 * what crawlers see equals what visitors see.
 */

export interface StoryLink {
  label: string;
  url: string;
}

export interface StoryChapter {
  id: string;
  name: string;
  title: string;
  body: string[];
  links?: StoryLink[];
}

export const STORY: StoryChapter[] = [
  {
    id: 'origin',
    name: 'Origin',
    title: 'From Udupi, on the coast of Karnataka.',
    body: ['I build software people rely on every day.'],
  },
  {
    id: 'craft',
    name: 'Craft',
    title: 'Every product starts as a problem worth solving.',
    body: ['Clean architecture. Fast interfaces. Code that survives the next developer.'],
  },
  {
    id: 'systems',
    name: 'Systems that touch the real world',
    title: 'Software that switches on the lights.',
    body: ['Isha · Voltex controls lights, fans and AC across multiple homes, live, through Home Assistant and ESP32.'],
    links: [{ label: 'See it live', url: 'https://ishaliving.co.in' }],
  },
  {
    id: 'intelligence',
    name: 'Intelligence',
    title: 'AI that reasons over your own data.',
    body: ['Agentic workflows, retrieval-augmented generation and local LLMs, built to run inside a business, not just a demo.'],
  },
  {
    id: 'proof',
    name: 'Proof',
    title: 'Built for real businesses. Live today.',
    body: ['Web portal · Training platform · Examination portal, for SoVir Technologies.'],
    links: [
      { label: 'Web portal', url: 'https://www.sovirtechnologies.in/' },
      { label: 'Training platform', url: 'https://training.sovirtechnologies.in' },
      { label: 'Examination portal', url: 'https://examportal.sovirakademie.com' },
    ],
  },
  {
    id: 'promise',
    name: 'The promise',
    title: 'You bring the idea. I take it to launch.',
    body: ['Clear scope · Honest timelines · Clean handover', 'Replies within 24 hours · Remote, worldwide'],
  },
];

export const STACK_WORDS = ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Python'];

export const HIRE = {
  title: 'Have a project in mind?',
  intro: 'Tell me about it. I reply within 24 hours.',
  badge: 'Taking new projects',
  trust: ['Open for freelance', 'Remote, worldwide', 'Your details go only to my inbox'],
  needs: ['Website', 'Web app', 'AI integration', 'Smart home / IoT', 'Something else'],
  timelines: ['ASAP', '1–3 months', 'Flexible'],
};
