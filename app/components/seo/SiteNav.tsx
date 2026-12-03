import Link from "next/link";
import { RESUME_PATH } from "../../lib/site";

// Real <a href> links over the 3D canvas so every page is one click from home.
const SiteNav = () => (
  <nav
    aria-label="Site"
    className="fixed top-2 left-3 md:top-6 md:left-8 z-[3] flex gap-4 text-xs md:text-sm tracking-wider uppercase text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]"
  >
    <Link href="/about" className="hover:underline underline-offset-4">About</Link>
    <Link href="/projects" className="hover:underline underline-offset-4">Projects</Link>
    <a href={RESUME_PATH} target="_blank" rel="noopener" className="hover:underline underline-offset-4">Resume</a>
  </nav>
);

export default SiteNav;
