import Link from "next/link";
import { HIRE, STORY } from "../../constants/story";
import { WORK_TIMELINE } from "../../constants/work";
import { FAQ, PERSON, PROJECT_ENTRIES, RESUME_PATH, SERVICES } from "../../lib/site";

// Text version of what the 3D scene shows. Visually hidden (sr-only) but present in the
// server HTML for crawlers, AI search and screen readers. Keep it in sync with the canvas.
const SeoContent = () => (
  <main className="sr-only">
    <h1>{PERSON.name} — Portfolio of a {PERSON.tagline}</h1>
    <p>Hi, I am Joylan. {PERSON.summary}</p>
    <p>Also known as {PERSON.nicknames.join(', ')} · GitHub Joylan9.</p>

    {STORY.map((c) => (
      <section key={c.id}>
        <h2>{c.title}</h2>
        {c.body.map((b) => <p key={b}>{b}</p>)}
        {c.links?.map((l) => <p key={l.url}><a href={l.url}>{l.label}</a></p>)}
      </section>
    ))}

    <section>
      <h2>What Joylan Dsouza does</h2>
      {SERVICES.map((s) => (
        <p key={s.title}><strong>{s.title}:</strong> {s.text}</p>
      ))}
    </section>

    <section>
      <h2>Work &amp; education</h2>
      <ol>
        {WORK_TIMELINE.filter((t) => t.title !== 'Present').map((t) => (
          <li key={t.title}>{t.year} — {t.title}{t.subtitle ? `: ${t.subtitle}` : ''}</li>
        ))}
      </ol>
    </section>

    <section>
      <h2>Projects by Joylan Dsouza</h2>
      <ul>
        {PROJECT_ENTRIES.map((p) => (
          <li key={p.slug}>
            <h3><Link href={p.path}>{p.title}</Link> ({p.date})</h3>
            <p>{p.subtext}</p>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2>Skills</h2>
      <p>{PERSON.skills.join(', ')}.</p>
    </section>

    <section>
      <h2>Frequently asked questions</h2>
      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>

    <section>
      <h2>Contact</h2>
      <ul>
        {PERSON.links.map((l) => (
          <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>
        ))}
        <li><a href={RESUME_PATH}>Resume (PDF)</a></li>
        <li><Link href="/about">About Joylan Dsouza</Link></li>
        <li><Link href="/projects">Projects by Joylan Dsouza</Link></li>
        <li><Link href="/hire">{HIRE.title} Hire Joylan for freelance work</Link></li>
      </ul>
    </section>
  </main>
);

export default SeoContent;
