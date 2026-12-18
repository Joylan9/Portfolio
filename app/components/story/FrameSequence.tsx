'use client';

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";

import { VIEW_DISTANCE } from "../../constants/timeline";
import { useChapter } from "./Chapter";

interface Props {
  /** Folder in /public/story with d/ (1920px) and m/ (1280px) frames. */
  name: string;
  count: number;
  /** Multiplies the image colour so white text stays readable. */
  tint?: string;
  /** Desktop only: move the image right by this share of the view width. */
  shiftX?: number;
  /** Phones only: move the image up by this share of the view height. */
  shiftYMobile?: number;
}

/** Distance of the image plane behind the chapter text (world units). */
const DEPTH = 4;

/**
 * Full-bleed image sequence scrubbed by scroll, frame by frame
 * (like a video you drive with the wheel). Frames load in the background
 * after the page is idle; until a frame arrives the nearest loaded one shows.
 */
const FrameSequence = ({ name, count, tint = '#8a8a8a', shiftX = 0, shiftYMobile = 0 }: Props) => {
  const { state, layout, reduced } = useChapter();
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const frames = useRef<(HTMLImageElement | null)[]>([]);
  const shown = useRef(-1);
  const texture = useMemo(() => {
    const t = new THREE.Texture();
    t.colorSpace = THREE.SRGBColorSpace;
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return t;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const dir = `/story/${name}/${isMobile ? 'm' : 'd'}`;
    // Load every 4th frame first, then fill the gaps, so scrubbing works early.
    const order = [...Array(count).keys()].sort((a, b) => (a % 4 === 0 ? 0 : 1) - (b % 4 === 0 ? 0 : 1) || a - b);
    const load = async () => {
      for (const i of order) {
        if (cancelled) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = `${dir}/${String(i).padStart(3, '0')}.webp`;
        try { await img.decode(); } catch { continue; }
        frames.current[i] = img;
      }
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const start = () => { load(); };
    if (idle) idle(start); else setTimeout(start, 1500);
    return () => { cancelled = true; texture.dispose(); };
  }, [name, count, texture]);

  useFrame(() => {
    const { local, vis } = state.current;
    if (matRef.current) matRef.current.opacity = matRef.current.map ? vis : 0;
    if (vis <= 0.002) return;
    const target = reduced ? Math.floor(count / 2) : Math.min(count - 1, Math.floor(local * count));
    // Nearest loaded frame at or before the target, else after it.
    let i = target;
    while (i >= 0 && !frames.current[i]) i--;
    if (i < 0) { i = target; while (i < count && !frames.current[i]) i++; }
    if (i >= count || i === shown.current) return;
    texture.image = frames.current[i]!;
    texture.needsUpdate = true;
    shown.current = i;
    if (matRef.current && !matRef.current.map) {
      matRef.current.map = texture;
      matRef.current.needsUpdate = true;
    }
  });

  // Cover the whole view at this depth (16:9 frames), with a little bleed.
  const scale = (VIEW_DISTANCE + DEPTH) / VIEW_DISTANCE;
  const shift = layout.mobile ? 0 : shiftX * layout.W * scale;
  const lift = layout.mobile ? shiftYMobile * layout.H * scale : 0;
  const w = Math.max(layout.W * scale + shift * 2, layout.H * scale * (16 / 9)) * 1.08;
  const h = Math.max(w * (9 / 16), (layout.H * scale + lift * 2) * 1.08);
  const wFinal = h * (16 / 9);

  return (
    <mesh position={[shift, lift, -DEPTH]} renderOrder={-1}>
      <planeGeometry args={[wFinal, h]} />
      <meshBasicMaterial ref={matRef} color={tint} transparent opacity={0} depthWrite={false} toneMapped={false} />
    </mesh>
  );
};

export default FrameSequence;
