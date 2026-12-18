'use client';

import { useScroll } from "@react-three/drei";

import { HIRE, STORY } from "../../constants/story";
import Chapter from "./Chapter";
import FrameSequence from "./FrameSequence";
import { DataSphere, SiteFrames, StackWords } from "./Visuals";

const linkClass = "inline-flex min-h-11 items-center text-[15px] text-white underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const Links = ({ links }: { links: { label: string; url: string }[] }) => (
  <div className="flex flex-wrap gap-x-6 whitespace-nowrap">
    {links.map((l) => (
      <a key={l.url} href={l.url} target="_blank" rel="noopener" className={linkClass}>
        {l.label} <span aria-hidden className="ml-1">↗</span>
      </a>
    ))}
  </div>
);

// Rendered inside drei <Html> (its own React root), so the scroll element is passed in.
const HireCta = ({ scrollEl }: { scrollEl: HTMLDivElement }) => {
  const toForm = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The form is a normal section below the 3D scroll.
    document.getElementById('hire')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    // Land the 3D scroll at its end too, so scrolling back up shows EXPERIENCE.
    scrollEl.scrollTo({ top: scrollEl.scrollHeight });
  };
  return (
    <div className="flex flex-col items-start gap-4 whitespace-nowrap">
      <p className="flex items-center gap-2 text-[14px] text-white/85">
        <span aria-hidden className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#7CFFB2] motion-safe:animate-ping motion-safe:[animation-iteration-count:2]" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7CFFB2]" />
        </span>
        {HIRE.badge}
      </p>
      <button type="button" onClick={toForm}
        className="min-h-12 rounded-full bg-white px-7 text-[16px] font-medium text-[#0b1220] transition-transform duration-100 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Hire me
      </button>
    </div>
  );
};

const Story = () => {
  const data = useScroll();
  const [origin, craft, systems, intelligence, proof, promise] = STORY;
  return (
    <>
      <Chapter index={0} chapter={origin}><FrameSequence name="waves" count={60} tint="#9a9a9a" /></Chapter>
      <Chapter index={1} chapter={craft}>
        <FrameSequence name="code" count={60} tint="#b0b0b0" />
        <StackWords />
      </Chapter>
      <Chapter index={2} chapter={systems} extra={<Links links={systems.links!} />}>
        <FrameSequence name="bulb" count={48} tint="#ffffff" shiftX={0.25} shiftYMobile={0.12} />
      </Chapter>
      <Chapter index={3} chapter={intelligence}><DataSphere /></Chapter>
      <Chapter index={4} chapter={proof} extra={<Links links={proof.links!} />}>
        <SiteFrames names={proof.links!.map((l) => l.label)} />
      </Chapter>
      <Chapter index={5} chapter={promise} extra={<HireCta scrollEl={data.el} />} />
    </>
  );
};

export default Story;
