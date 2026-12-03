import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { breadcrumbNode, PERSON_ID, websiteNode } from "../../components/seo/JsonLd";
import PageShell from "../../components/seo/PageShell";
import { TECH_KEYWORDS } from "../../lib/keywords";
import { absoluteUrl, PROJECT_ENTRIES } from "../../lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => PROJECT_ENTRIES.map((p) => ({ slug: p.slug }));

const find = (slug: string) => PROJECT_ENTRIES.find((p) => p.slug === slug);

const clip = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

const projectKeywords = (title: string, text: string) => [
  title,
  `${title} Joylan Dsouza`,
  `${title} project`,
  'Joylan Dsouza projects',
  ...TECH_KEYWORDS.filter((t) => text.toLowerCase().includes(t.toLowerCase())),
];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const description = clip(`${p.title} by Joylan Dsouza (${p.date}). ${p.subtext}`);
  return {
    title: p.title,
    description,
    keywords: projectKeywords(p.title, p.subtext),
    alternates: { canonical: p.path },
    openGraph: { title: `${p.title} — Joylan Dsouza`, description, url: p.path, type: "article" },
  };
}

const ProjectPage = async ({ params }: Params) => {
  const p = find((await params).slug);
  if (!p) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: p.title, path: p.path },
  ];
  const live = p.urls?.find((u) => u.text === "Live")?.url;
  const others = PROJECT_ENTRIES.filter((o) => o.slug !== p.slug);

  return (
    <PageShell crumbs={crumbs}>
      <JsonLd
        graph={[
          websiteNode,
          breadcrumbNode(crumbs),
          {
            "@type": live ? "SoftwareApplication" : "SoftwareSourceCode",
            "@id": `${absoluteUrl(p.path)}#project`,
            name: p.title,
            description: p.subtext,
            dateCreated: p.date,
            keywords: projectKeywords(p.title, p.subtext).join(", "),
            author: { "@id": PERSON_ID },
            creator: { "@id": PERSON_ID },
            url: absoluteUrl(p.path),
            ...(live
              ? { applicationCategory: "WebApplication", operatingSystem: "Web", sameAs: live }
              : { codeRepository: p.urls?.[0]?.url }),
          },
        ]}
      />
      <h1>{p.title}</h1>
      <p className="text-xs uppercase tracking-wider text-neutral-500">
        Built by <Link href="/about">Joylan Dsouza</Link> · {p.date}
      </p>
      <p className="text-lg">{p.subtext}</p>

      {p.urls && p.urls.length > 0 && (
        <>
          <h2>Links</h2>
          <ul className="flex flex-wrap gap-4">
            {p.urls.map((u) => (
              <li key={u.url}><a href={u.url} target="_blank" rel="noopener">{u.text}</a></li>
            ))}
          </ul>
        </>
      )}

      {/* TODO(Joylan): add the problem, your role, key decisions and results for this project. */}

      <h2>More projects</h2>
      <ul className="space-y-2">
        {others.map((o) => (
          <li key={o.slug}><Link href={o.path}>{o.title}</Link> ({o.date})</li>
        ))}
      </ul>
    </PageShell>
  );
};

export default ProjectPage;
