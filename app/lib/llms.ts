import { WORK_TIMELINE } from "../constants/work";
import { ALL_KEYWORDS } from "./keywords";
import { absoluteUrl, CONTENT_UPDATED, FAQ, PERSON, PROJECT_ENTRIES, RESUME_PATH, SERVICES } from "./site";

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
    `- [Projects](${absoluteUrl('/projects')}): all projects`,
    ...PROJECT_ENTRIES.map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.subtext.split('. ')[0]}.`),
    `- [Full detail for LLMs](${absoluteUrl('/llms-full.txt')})`,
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
    ...FAQ.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Topics',
    '',
    ALL_KEYWORDS.join(', '),
    '',
    ...links(),
    '',
  ].join('\n');
