import Link from "next/link";
import { CONTENT_UPDATED, PERSON, RESUME_PATH } from "../../lib/site";

type Crumb = { name: string; path: string };

// Simple, readable shell for the text pages (about, projects). Dark, matching the 3D site.
const PageShell = ({ crumbs, children }: { crumbs: Crumb[]; children: React.ReactNode }) => (
  <div className="min-h-[100dvh] bg-[#0a0a0a] text-neutral-200 select-text [&_*]:select-text">
    <div className="mx-auto max-w-3xl px-5 py-10 md:py-16">
      <header className="flex flex-wrap items-center justify-between gap-4 text-sm uppercase tracking-wider">
        <Link href="/" className="font-serif text-xl normal-case text-white">{PERSON.name}</Link>
        <nav aria-label="Site" className="flex gap-5">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/projects" className="hover:text-white">Projects</Link>
          <Link href="/hire" className="hover:text-white">Hire</Link>
          <a href={RESUME_PATH} target="_blank" rel="noopener" className="hover:text-white">Resume</a>
        </nav>
      </header>

      <nav aria-label="Breadcrumb" className="mt-10 text-xs text-neutral-400">
        <ol className="flex flex-wrap gap-2">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === crumbs.length - 1
                ? <span aria-current="page" className="text-neutral-200">{c.name}</span>
                : <Link href={c.path} className="hover:text-white">{c.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>

      <main className="mt-6 leading-relaxed [&_h1]:font-serif [&_h1]:text-4xl [&_h1]:md:text-5xl [&_h1]:text-white [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:text-white [&_h3]:text-lg [&_h3]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_p]:mt-3">
        {children}
      </main>

      <footer className="mt-16 border-t border-neutral-800 pt-6 text-xs text-neutral-500 flex flex-wrap justify-between gap-3">
        <span>© {PERSON.name} · Updated <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED}</time></span>
        <span className="flex gap-4">
          {PERSON.links.map((l) => <a key={l.name} href={l.url} rel="me noopener" target="_blank" className="hover:text-white">{l.name}</a>)}
        </span>
      </footer>
    </div>
  </div>
);

export default PageShell;
