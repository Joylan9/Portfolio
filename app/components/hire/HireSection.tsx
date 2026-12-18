import { HIRE } from "../../constants/story";
import { PERSON, RESUME_PATH } from "../../lib/site";
import HireForm from "./HireForm";

/**
 * "Let's build" chapter: heading, promises, the form and contact links.
 * Used as the last screen of the homepage scroll and on /hire.
 */
const HireSection = ({ as: Heading = 'h2', idPrefix, className = 'px-6 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' }: {
  as?: 'h1' | 'h2'; idPrefix?: string; className?: string;
}) => (
  <div className={`mx-auto grid w-full max-w-6xl gap-12 lg:gap-16 ${className}`}>
    <div>
      <p className="flex items-center gap-2 text-[15px] text-white/80">
        <span aria-hidden className="inline-flex h-2 w-2 rounded-full bg-[#7CFFB2]" />
        {HIRE.badge}
      </p>
      <Heading className="mt-5 font-serif text-[clamp(40px,6vw,76px)] leading-[0.95] tracking-[-0.03em] text-white">
        {HIRE.title}
      </Heading>
      <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.55] text-white/75">{HIRE.intro}</p>
      <ul className="mt-8 grid gap-2 text-[16px] text-white/80">
        {HIRE.trust.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <p className="mt-8 flex flex-wrap gap-x-6 text-[15px]">
        {[...PERSON.links, { name: 'Resume', url: RESUME_PATH }].map((l) => (
          <a key={l.name} href={l.url} target="_blank" rel={l.name === 'Resume' ? 'noopener' : 'me noopener'}
            className="inline-flex min-h-11 items-center text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {l.name}
          </a>
        ))}
      </p>
    </div>
    <HireForm idPrefix={idPrefix} />
  </div>
);

export default HireSection;
