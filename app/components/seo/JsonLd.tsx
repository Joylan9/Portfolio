import { ALL_KEYWORDS, TECH_KEYWORDS } from "../../lib/keywords";
import { absoluteUrl, CONTENT_UPDATED, PERSON, SITE_URL } from "../../lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PERSON.name,
  alternateName: PERSON.alternateNames,
  url: SITE_URL,
  image: absoluteUrl('/opengraph-image'),
  jobTitle: PERSON.jobTitle,
  description: PERSON.summary,
  disambiguatingDescription: PERSON.disambiguation,
  givenName: 'Joylan',
  familyName: 'Dsouza',
  nationality: { '@type': 'Country', name: 'India' },
  workLocation: [{ '@type': 'City', name: 'Udupi' }, { '@type': 'City', name: 'Mangalore' }],
  address: {
    '@type': 'PostalAddress',
    addressLocality: PERSON.locality,
    addressRegion: PERSON.region,
    addressCountry: PERSON.country,
  },
  homeLocation: { '@type': 'Place', name: 'Udupi, Karnataka, India' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: PERSON.education.name,
    address: { '@type': 'PostalAddress', addressLocality: 'Mangalore', addressRegion: 'Karnataka', addressCountry: 'IN' },
  },
  affiliation: { '@type': 'Organization', name: PERSON.work.name, url: PERSON.work.url },
  hasOccupation: {
    '@type': 'Occupation',
    name: PERSON.jobTitle,
    occupationLocation: { '@type': 'City', name: 'Udupi' },
    skills: PERSON.skills.join(', '),
  },
  knowsAbout: TECH_KEYWORDS,
  hasCredential: PERSON.certifications.map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c.name,
    credentialCategory: 'certificate',
    recognizedBy: { '@type': 'Organization', name: c.issuer },
  })),
  sameAs: PERSON.sameAs,
};

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: `${PERSON.name} — Portfolio`,
  alternateName: PERSON.alternateNames,
  inLanguage: 'en',
  keywords: ALL_KEYWORDS.join(', '),
  publisher: { '@id': PERSON_ID },
  author: { '@id': PERSON_ID },
};

export const profilePageNode = (path: string) => ({
  '@type': 'ProfilePage',
  '@id': `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name: `${PERSON.name} — ${PERSON.jobTitle}`,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
  dateModified: CONTENT_UPDATED,
  inLanguage: 'en',
});

export const breadcrumbNode = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

const JsonLd = ({ graph }: { graph: object[] }) => (
  <script
    type="application/ld+json"
    // JSON.stringify output with "<" escaped is safe to inline.
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
    }}
  />
);

export default JsonLd;
