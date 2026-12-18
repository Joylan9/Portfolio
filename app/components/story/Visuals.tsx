'use client';

import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";

import { STACK_WORDS } from "../../constants/story";
import { useChapter } from "./Chapter";

/** Small seeded random (mulberry32): same particle layout every render. */
const seeded = (a: number) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const smooth = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };

/** Chapter 2: stack words drifting past at three depths (parallax). */
export const StackWords = () => {
  const { state, layout, reduced } = useChapter();
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const { W, H, mobile } = layout;

  const items = useMemo(() => STACK_WORDS.map((word, i) => {
    const depth = [0.6, 2.2, 3.6][i % 3];
    const col = i % 2 === 0 ? 1 : -1;
    return {
      word,
      depth,
      x: mobile ? (col * W * 0.22) : W * (0.05 + (i % 3) * 0.13),
      y: mobile ? H * (0.42 - i * 0.07) : H * (0.3 - i * 0.12),
      dir: col,
    };
  }), [W, H, mobile]);

  useFrame(() => {
    const { local, vis } = state.current;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const it = items[i];
      m.position.x = it.x + (reduced ? 0 : (local - 0.5) * it.dir * (0.6 + it.depth * 0.5));
      /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
      (m as any).fillOpacity = vis * (0.35 + 0.15 * (3.6 - it.depth));
    });
  });

  return (
    <>
      {items.map((it, i) => (
        <Text key={it.word} ref={(m: THREE.Mesh | null) => { refs.current[i] = m; }}
          font="./Vercetti-Regular.woff" fontSize={(mobile ? 0.26 : 0.42) * (1 - it.depth * 0.12)}
          position={[it.x, it.y, it.depth]} anchorX="center" color="white" fillOpacity={0}>
          {it.word}
        </Text>
      ))}
    </>
  );
};

const sphereVertex = /* glsl */`
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uMix;
  uniform float uSize;
  varying float vSeed;
  void main() {
    vec3 p = mix(position, aTarget, uMix);
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.6 + aSeed) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const sphereFragment = /* glsl */`
  uniform float uOpacity;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d) * uOpacity;
    vec3 col = mix(vec3(0.55, 0.85, 1.0), vec3(1.0), vSeed);
    gl_FragColor = vec4(col, a);
  }
`;

/** Chapter 4: scattered particles converge into a sphere (data -> answer). */
export const DataSphere = () => {
  const { state, layout, reduced } = useChapter();
  const groupRef = useRef<THREE.Group>(null);
  const count = isMobile ? 1400 : 3200;
  const radius = layout.mobile ? 1.5 : 2.4;

  const { geometry, material } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    const rand = seeded(7);
    for (let i = 0; i < count; i++) {
      // Scatter: a wide flat cloud around the sphere.
      pos[i * 3] = (rand() - 0.3) * radius * 3.6;
      pos[i * 3 + 1] = (rand() - 0.5) * radius * 5;
      pos[i * 3 + 2] = (rand() - 0.5) * radius * 3;
      // Target: evenly spread on a sphere (Fibonacci).
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      target[i * 3] = Math.cos(t) * r * radius;
      target[i * 3 + 1] = y * radius;
      target[i * 3 + 2] = Math.sin(t) * r * radius;
      seed[i] = rand();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader: sphereVertex,
      fragmentShader: sphereFragment,
      uniforms: { uMix: { value: 0 }, uOpacity: { value: 0 }, uSize: { value: 60 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry, material };
  }, [count, radius]);

  useFrame(() => {
    const { local, vis } = state.current;
    material.uniforms.uMix.value = reduced ? 1 : smooth((local - 0.12) / 0.45);
    material.uniforms.uOpacity.value = vis * 0.9;
    if (groupRef.current && !reduced) groupRef.current.rotation.y = local * Math.PI * 0.8;
  });

  const [vx, vy] = layout.visual;
  return (
    <group position={[vx, vy, 1]}>
      <group ref={groupRef}>
        <points geometry={geometry} material={material} frustumCulled={false} />
      </group>
    </group>
  );
};

/**
 * Chapter 5: three frames for the live sites slide in from three depths.
 * TODO(Joylan): placeholders until the SoVir sites are reachable again; then
 * swap in tall screenshots of each site that scroll inside the frame.
 */
export const SiteFrames = ({ names }: { names: string[] }) => {
  const { state, layout, reduced } = useChapter();
  const refs = useRef<(THREE.Group | null)[]>([]);
  const mats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const labels = useRef<(THREE.Mesh | null)[]>([]);
  const { mobile } = layout;
  const [vx, vy] = layout.visual;
  const w = mobile ? 1.55 : 2.3;
  const h = w * 1.3;
  const gap = w * 1.12;

  useFrame(() => {
    const { local, vis } = state.current;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const p = reduced ? 1 : smooth((local - 0.08 - i * 0.07) / 0.3);
      g.position.z = 0.3 + (1 - p) * (2 + i * 1.5);
      g.position.y = (mobile ? 0 : (i - 1) * -0.25) - (1 - p) * 1.5;
      if (mats.current[i]) mats.current[i]!.opacity = vis * p;
      /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
      if (labels.current[i]) (labels.current[i] as any).fillOpacity = vis * p;
    });
  });

  return (
    <group position={[vx, vy, 0]}>
      {names.map((name, i) => (
        <group key={name} position={[(i - 1) * gap, 0, 0]} ref={(g) => { refs.current[i] = g; }}>
          <mesh>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial ref={(m) => { mats.current[i] = m; }} color="#0d1b2a" transparent opacity={0} />
          </mesh>
          <Text ref={(m: THREE.Mesh | null) => { labels.current[i] = m; }} fillOpacity={0}
            font="./Vercetti-Regular.woff" fontSize={mobile ? 0.12 : 0.16} maxWidth={w * 0.8}
            position={[-w * 0.4, -h * 0.4, 0.01]} anchorX="left" anchorY="bottom" color="white">
            {name}
          </Text>
        </group>
      ))}
    </group>
  );
};
