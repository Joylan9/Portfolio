'use client';

import { Scroll } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

import { PAGES } from "../../constants/timeline";
import HireSection from "./HireSection";

const stop = (e: React.SyntheticEvent) => e.stopPropagation();

/**
 * Last screen of the homepage scroll: real HTML (typing, autofill, screen
 * readers) laid over the canvas. drei moves the html layer (pages - 1)
 * canvas heights over the whole scroll, so the section sits on the last one.
 */
const HireScroll = () => {
  const height = useThree((s) => s.size.height);
  return (
    <Scroll html style={{ width: '100%' }}>
      <section id="hire" aria-label="Hire Joylan"
        // Keep clicks and pointer moves on the form from reaching the 3D scene behind it.
        onClick={stop} onPointerDown={stop} onPointerUp={stop} onPointerMove={stop}
        style={{ position: 'absolute', top: (PAGES - 1) * height, left: 0, width: '100%', height: '100dvh' }}
        className="flex flex-col overflow-y-auto bg-[#0a0a0a] py-16 text-white select-text [&_*]:select-text">
        <div className="my-auto w-full">
          <HireSection idPrefix="home-hire" />
          <p className="mx-auto mt-12 w-full max-w-6xl px-6 text-[13px] text-white/45 md:px-12">
            Story footage from <a href="https://www.pexels.com" target="_blank" rel="noopener" className="underline underline-offset-2">Pexels</a>.
          </p>
        </div>
      </section>
    </Scroll>
  );
};

export default HireScroll;
