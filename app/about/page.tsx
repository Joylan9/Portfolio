import type { Metadata } from "next";
import Link from "next/link";
import { WORK_TIMELINE } from "../constants/work";
import JsonLd, { breadcrumbNode, personNode, profilePageNode, websiteNode } from "../components/seo/JsonLd";
import PageShell from "../components/seo/PageShell";
import { ABOUT_KEYWORDS } from "../lib/keywords";
import { FAQ, PERSON, PROJECT_ENTRIES, RESUME_PATH, SERVICES } from "../lib/site";

const description =
  "About Joylan Dsouza: full-stack software engineer from Udupi, Karnataka. Education at Canara Engineering College, SoVir Technologies experience, skills and projects.";

export const metadata: Metadata = {
  title: "About Joylan Dsouza — Full-Stack Engineer",
  description,
  keywords: ABOUT_KEYWORDS,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Joylan Dsouza", description, url: "/about", type: "profile" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];

const AboutPage = () => (
  <PageShell crumbs={crumbs}>
    <JsonLd
      graph={[
        websiteNode,
        personNode,
        profilePageNode("/about"),
        breadcrumbNode(crumbs),
        {
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]}
    />

    <h1>About {PERSON.name}</h1>
    <p className="text-lg text-neutral-300">{PERSON.tagline}</p>
    <p className="text-sm text-neutral-400">Also known as {PERSON.nicknames.join(', ')} · {PERSON.alternateNames.slice(0, 4).join(', ')} · GitHub Joylan9</p>
    <p>{PERSON.summary}</p>

    <h2>What I do</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {SERVICES.map((s) => (
        <div key={s.title}>
          <h3>{s.title}</h3>
          <p className="!mt-1">{s.text}</p>
        </div>
      ))}
    </div>

    <h2>Experience</h2>
    <p>
      <strong className="text-white">{PERSON.work.role}</strong>, {" "}
      <a href={PERSON.work.url} target="_blank" rel="noopener">{PERSON.work.name}</a> ({PERSON.work.year}). Full-stack
      web development with React, Node.js, Express.js and MongoDB (see <Link href="/projects">projects</Link>).
    </p>

    <h2>Education</h2>
    <ol className="space-y-2">
      {WORK_TIMELINE.filter((t) => t.title !== "Present" && t.title !== PERSON.work.name)
        .reverse()
        .map((t) => (
          <li key={t.title}>
            <strong className="text-white">{t.title}</strong> — {t.subtitle} ({t.year})
          </li>
        ))}
    </ol>
    <p>
      {PERSON.education.degree}, {PERSON.education.name}, {PERSON.education.city} ({PERSON.education.years}),{" "}
      {PERSON.education.grade}.
    </p>

    <h2>Skills</h2>
    <ul className="flex flex-wrap gap-2">
      {PERSON.skills.map((s) => (
        <li key={s} className="rounded-full border border-neutral-700 px-3 py-1 text-sm">{s}</li>
      ))}
    </ul>

    <h2>Certifications</h2>
    <ul className="space-y-1">
      {PERSON.certifications.map((c) => (
        <li key={c.name}>{c.name} — {c.issuer} ({c.year})</li>
      ))}
    </ul>

    <h2>Selected projects</h2>
    <ul className="space-y-2">
      {PROJECT_ENTRIES.map((p) => (
        <li key={p.slug}><Link href={p.path}>{p.title}</Link> ({p.date})</li>
      ))}
    </ul>

    <h2>Frequently asked questions</h2>
    {FAQ.map((f) => (
      <div key={f.q} className="mt-6">
        <h3>{f.q}</h3>
        <p>{f.a}</p>
      </div>
    ))}

    <h2>Contact</h2>
    <p>
      {PERSON.links.map((l, i) => (
        <span key={l.name}>{i > 0 && " · "}<a href={l.url} rel="me noopener" target="_blank">{l.name}</a></span>
      ))}
      {" · "}<a href={RESUME_PATH} target="_blank" rel="noopener">Resume (PDF)</a>
    </p>
  </PageShell>
);

export default AboutPage;
