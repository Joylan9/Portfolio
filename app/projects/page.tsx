import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbNode, PERSON_ID, websiteNode } from "../components/seo/JsonLd";
import PageShell from "../components/seo/PageShell";
import { PROJECTS_KEYWORDS } from "../lib/keywords";
import { absoluteUrl, PROJECT_ENTRIES } from "../lib/site";

const description =
  "Projects by Joylan Dsouza: Isha · Voltex smart-home platform, an enterprise agentic AI platform, and SoVir Technologies web, training and exam portals.";

export const metadata: Metadata = {
  title: "Projects — Full-Stack, AI & Smart Home",
  description,
  keywords: PROJECTS_KEYWORDS,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects by Joylan Dsouza", description, url: "/projects" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }];

const ProjectsPage = () => (
  <PageShell crumbs={crumbs}>
    <JsonLd
      graph={[
        websiteNode,
        breadcrumbNode(crumbs),
        {
          "@type": "CollectionPage",
          url: absoluteUrl("/projects"),
          name: "Projects by Joylan Dsouza",
          author: { "@id": PERSON_ID },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: PROJECT_ENTRIES.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(p.path),
              name: p.title,
            })),
          },
        },
      ]}
    />
    <h1>Projects by Joylan Dsouza</h1>
    <p>Full-stack, AI and smart-home software I have designed and built.</p>
    <ul className="mt-8 space-y-8">
      {PROJECT_ENTRIES.map((p) => (
        <li key={p.slug} className="border-l border-neutral-700 pl-5">
          <h2 className="!mt-0 !mb-1 !text-xl"><Link href={p.path}>{p.title}</Link></h2>
          <p className="text-xs uppercase tracking-wider text-neutral-500">{p.date}</p>
          <p>{p.subtext}</p>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default ProjectsPage;
