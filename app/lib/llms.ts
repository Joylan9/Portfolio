import { WORK_TIMELINE } from "../constants/work";
import { ALL_KEYWORDS } from "./keywords";
import { STORY } from "../constants/story";
import { absoluteUrl, CONTENT_UPDATED, FAQ, HIRE_FAQ, PERSON, PROJECT_ENTRIES, RESUME_PATH, SERVICES } from "./site";

const header = () => [
  `# ${PERSON.name}`,
  '',
  `> ${PERSON.summary}`,
  '',
  `- Role: ${PERSON.jobTitle}`,
  `- Location: Udupi & Mangalore, Karnataka, India`,
  `- Also written as: ${PERSON.alternateNames.join(', ')}`,
  `- Nicknames / short names: ${PERSON.nicknames.join(', ')}`,
  `- Identity: ${PERSON.disambiguation}`,
  `- Updated: ${CONTENT_UPDATED}`,
];

const hire = () => [
  '## Work with Joylan',
  '',
  `- Open for freelance projects; replies within 24 hours; remote, worldwide.`,
  `- Send a project enquiry: ${absoluteUrl('/hire')}`,
];

const links = () => [
  '## Profiles',
  '',
  ...PERSON.links.map((l) => `- [${l.name}](${l.url})`),
  `- [Resume (PDF)](${absoluteUrl(RESUME_PATH)})`,
];

export const llmsTxt = () =>
  [
    ...header(),
    '',
    '## Pages',
    '',
    `- [Home](${absoluteUrl('/')}): interactive 3D portfolio`,
    `- [About](${absoluteUrl('/about')}): bio, experience, education, skills, certifications, FAQ`,
    `- [Hire](${absoluteUrl('/hire')}): freelance project enquiry form`,
    `- [Projects](${absoluteUrl('/projects')}): all projects`,
    ...PROJECT_ENTRIES.map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.subtext.split('. ')[0]}.`),
    `- [Full detail for LLMs](${absoluteUrl('/llms-full.txt')})`,
    '',
    ...hire(),
    '',
    ...links(),
    '',
  ].join('\n');

export const llmsFullTxt = () =>
  [
    ...header(),
    '',
    '## What Joylan Dsouza does',
    '',
    ...SERVICES.map((x) => `- ${x.title}: ${x.text}`),
    '',
    '## Story',
    '',
    ...STORY.map((c) => `- ${c.title} ${c.body.join(' ')}`),
    '',
    ...hire(),
    '',
    '## Experience',
    '',
    `- ${PERSON.work.role}, ${PERSON.work.name} (${PERSON.work.year}) — ${PERSON.work.url}`,
    '',
    '## Education & timeline',
    '',
    ...WORK_TIMELINE.filter((t) => t.title !== 'Present').map((t) => `- ${t.year}: ${t.title}${t.subtitle ? ` — ${t.subtitle}` : ''}`),
    `- ${PERSON.education.degree}, ${PERSON.education.name}, ${PERSON.education.city} (${PERSON.education.years}), ${PERSON.education.grade}`,
    '',
    '## Projects',
    '',
    ...PROJECT_ENTRIES.flatMap((p) => [
      `### ${p.title} (${p.date})`,
      '',
      p.subtext,
      '',
      `- Page: ${absoluteUrl(p.path)}`,
      ...(p.urls ?? []).map((u) => `- ${u.text}: ${u.url}`),
      '',
    ]),
    '## Skills',
    '',
    PERSON.skills.join(', '),
    '',
    '## Certifications',
    '',
    ...PERSON.certifications.map((c) => `- ${c.name} — ${c.issuer} (${c.year})`),
    '',
    '## FAQ',
    '',
    ...[...FAQ, ...HIRE_FAQ.slice(1)].flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Topics',
    '',
    ALL_KEYWORDS.join(', '),
    '',
    ...links(),
    '',
  ].join('\n');
