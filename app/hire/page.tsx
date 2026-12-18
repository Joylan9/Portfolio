import type { Metadata } from "next";
import HireSection from "../components/hire/HireSection";
import JsonLd, { breadcrumbNode, PERSON_ID, personNode, WEBSITE_ID, websiteNode } from "../components/seo/JsonLd";
import PageShell from "../components/seo/PageShell";
import { HIRE_KEYWORDS } from "../lib/keywords";
import { absoluteUrl, HIRE_FAQ, PERSON, SERVICES } from "../lib/site";

const description =
  "Hire Joylan Dsouza, freelance full-stack developer from Udupi, Karnataka: websites, web apps, AI integrations and smart-home systems. Remote, worldwide. Replies within 24 hours.";

export const metadata: Metadata = {
  title: "Hire a Freelance Full-Stack Developer in Udupi",
  description,
  keywords: HIRE_KEYWORDS,
  alternates: { canonical: "/hire" },
  openGraph: { title: "Hire Joylan Dsouza — Freelance Full-Stack Developer", description, url: "/hire", type: "website" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Hire", path: "/hire" }];

const HirePage = () => (
  <PageShell crumbs={crumbs}>
    <JsonLd
      graph={[
        websiteNode,
        personNode,
        breadcrumbNode(crumbs),
        {
          "@type": "ContactPage",
          "@id": `${absoluteUrl("/hire")}#webpage`,
          url: absoluteUrl("/hire"),
          name: `Hire ${PERSON.name}`,
          description,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": PERSON_ID },
          mainEntity: { "@id": `${absoluteUrl("/hire")}#service` },
          inLanguage: "en",
        },
        {
          "@type": "ProfessionalService",
          "@id": `${absoluteUrl("/hire")}#service`,
          name: `${PERSON.name} — Freelance Full-Stack Development`,
          url: absoluteUrl("/hire"),
          description,
          founder: { "@id": PERSON_ID },
          employee: { "@id": PERSON_ID },
          address: { "@type": "PostalAddress", addressLocality: PERSON.locality, addressRegion: PERSON.region, addressCountry: PERSON.country },
          areaServed: [{ "@type": "City", name: "Udupi" }, { "@type": "City", name: "Mangalore" }, { "@type": "Country", name: "India" }, "Worldwide"],
          knowsAbout: PERSON.skills,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Services",
            itemListElement: SERVICES.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.text },
            })),
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: HIRE_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]}
    />

    <HireSection as="h1" idPrefix="hire" className="mt-4 px-0" />

    <h2>What I build</h2>
    {SERVICES.map((s) => (
      <div key={s.title} className="mt-6">
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </div>
    ))}

    <h2>Questions</h2>
    {HIRE_FAQ.map((f) => (
      <div key={f.q} className="mt-6">
        <h3>{f.q}</h3>
        <p>{f.a}</p>
      </div>
    ))}
  </PageShell>
);

export default HirePage;
