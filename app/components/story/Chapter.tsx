'use client';

import { Html, Text, useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { createContext, useContext, useMemo, useRef } from "react";
import * as THREE from "three";

import { CHAPTERS, VIEW_DISTANCE } from "../../constants/timeline";
import { StoryChapter } from "../../constants/story";

export interface ChapterState {
  /** 0..1 across the chapter's whole visible window (scroll-scrubbed). */
  local: number;
  /** 0..1 fade-in, then fade-out multiplied in: overall visibility. */
  vis: number;
  /** 0..1 entrance only. */
  enter: number;
}

export interface ChapterLayout {
  /** Visible width/height of the chapter plane while it is read. */
  W: number;
  H: number;
  mobile: boolean;
  /** Where the chapter's visual sits (local x, y). */
  visual: [number, number];
}

interface Ctx { state: React.RefObject<ChapterState>; layout: ChapterLayout; reduced: boolean }
const ChapterContext = createContext<Ctx | null>(null);
export const useChapter = () => useContext(ChapterContext)!;

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const smooth = (x: number) => x * x * (3 - 2 * x);

interface ChapterProps {
  index: number;
  chapter: StoryChapter;
  children?: React.ReactNode;
  /** Extra HTML (buttons, badge) rendered under the body text. */
  extra?: React.ReactNode;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const setOpacity = (obj: any, o: number) => { if (obj) obj.fillOpacity = o; };

const Chapter = ({ index, chapter, children, extra }: ChapterProps) => {
  const data = useScroll();
  const { size, camera, gl } = useThree();
  // Canvas wrapper: fixed on screen (the scroll element and data.fixed are not usable, see below).
  const htmlLayer = useMemo(() => ({ current: gl.domElement.parentElement as HTMLElement }), [gl]);
  const groupRef = useRef<THREE.Group>(null);
  const titleRef = useRef<THREE.Mesh>(null);
  const bodyRefs = useRef<(THREE.Mesh | null)[]>([]);
  const htmlRef = useRef<HTMLDivElement>(null);
  const extraRef = useRef<THREE.Group>(null);
  /** Measured height of each body block (lines wrap on small screens). */
  const bodyHeights = useRef<number[]>([]);
  const state = useRef<ChapterState>({ local: 0, vis: 0, enter: 0 });
  const reduced = useMemo(() => reducedMotion(), []);
  const c = CHAPTERS[index];

  const layout = useMemo<ChapterLayout>(() => {
    const fov = (camera as THREE.PerspectiveCamera).fov ?? 75;
    const H = 2 * VIEW_DISTANCE * Math.tan(THREE.MathUtils.degToRad(fov / 2));
    const aspect = size.width / size.height;
    const W = H * aspect;
    const mobile = aspect < 1;
    return { W, H, mobile, visual: mobile ? [0, H * 0.2] : [W * 0.22, 0] };
  }, [size.width, size.height, camera]);

  const { W, H, mobile } = layout;
  const textX = mobile ? -W * 0.43 : -W * 0.42;
  const maxWidth = mobile ? W * 0.86 : W * 0.4;
  const titleSize = mobile ? Math.min(W * 0.088, 0.62) : Math.min(W * 0.05, 1.2);
  // Body never below ~16px on screen (H world units = viewport height).
  const bodySize = Math.max(titleSize * 0.34, H * 0.02);
  // Phones: words sit low, the visual takes the top half.
  const titleY = mobile ? -H * 0.14 : H * 0.04;
  const bodyY = titleY - titleSize * 0.45;

  useFrame(() => {
    const fin = data.range(...c.fadeIn);
    const fout = data.range(...c.fadeOut);
    const vis = smooth(fin) * (1 - smooth(fout));
    state.current.local = data.range(...c.range);
    state.current.vis = vis;
    state.current.enter = fin;

    if (htmlRef.current) {
      const b0 = Math.max((fin - 0.3) / 0.7, 0);
      const o = vis * smooth(b0);
      htmlRef.current.style.opacity = String(o);
      htmlRef.current.style.visibility = o > 0.05 ? 'visible' : 'hidden';
    }
    if (groupRef.current) groupRef.current.visible = vis > 0.002;
    if (vis <= 0.002) return;

    // Title rises first, body follows: scrubbed by scroll, not by time.
    const t = smooth(Math.min(fin / 0.7, 1));
    const b = smooth(Math.max((fin - 0.3) / 0.7, 0));
    const lift = reduced ? 0 : 1;
    if (titleRef.current) {
      titleRef.current.position.y = titleY - (1 - t) * titleSize * 1.2 * lift;
      setOpacity(titleRef.current, vis * t);
    }
    let y = bodyY;
    bodyRefs.current.forEach((m, i) => {
      if (!m) return;
      m.position.y = y - (1 - b) * bodySize * 3 * lift;
      setOpacity(m, vis * b * 0.85);
      y -= (bodyHeights.current[i] ?? bodySize * 1.5) + bodySize * 0.9;
    });
    if (extraRef.current) extraRef.current.position.y = y - bodySize * 1.2;
  });

  return (
    <group ref={groupRef} position={[0, c.y, 5]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
      <ChapterContext.Provider value={{ state, layout, reduced }}>
        <Text ref={titleRef} font="./soria-font.ttf" fontSize={titleSize} maxWidth={maxWidth}
          lineHeight={0.95} letterSpacing={-0.02} anchorX="left" anchorY="bottom"
          position={[textX, titleY, 0.05]} color="white" fillOpacity={0}>
          {chapter.title}
        </Text>
        {chapter.body.map((line, i) => (
          <Text key={line} ref={(m: THREE.Mesh | null) => { bodyRefs.current[i] = m; }}
            font="./Vercetti-Regular.woff" fontSize={bodySize} maxWidth={maxWidth} lineHeight={1.5}
            anchorX="left" anchorY="top" position={[textX, bodyY - i * bodySize * 2.4, 0.05]}
            color="white" fillOpacity={0}
            onSync={(m: any) => {
              const bb = m.textRenderInfo?.blockBounds;
              if (bb) bodyHeights.current[i] = bb[3] - bb[1];
            }}>
            {line}
          </Text>
        ))}
        {extra && (
          <group ref={extraRef} position={[textX, bodyY, 0.05]}>
            {/* Own layer: drei's <Scroll html> owns data.fixed and would wipe it, and the
                default target (the scroll element) would scroll the button away. */}
            <Html portal={htmlLayer} zIndexRange={[5, 0]}>
              <div ref={htmlRef} className="story-html" style={{ opacity: 0, visibility: 'hidden' }}
                // Keep the page scrolling when the wheel is over a link or button.
                onWheel={(e) => data.el.scrollBy(0, e.deltaY)}>
                {extra}
              </div>
            </Html>
          </group>
        )}
        {children}
      </ChapterContext.Provider>
    </group>
  );
};

export default Chapter;
