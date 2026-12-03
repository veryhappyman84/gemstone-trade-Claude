"use client";
import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Html, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { Gem, GemStudio } from "./Gem";
import { Particles } from "./Particles";
import { createCrystalGeometry, createGemGeometry } from "@/lib/gemGeometry";
import { GEMS } from "@/lib/catalog";
import { pointerState, prefersReducedMotion, scrollState } from "@/lib/motion";

// ─── The Descent ─────────────────────────────────────────────────────────────
// One continuous world. Each chapter lives 7 units deeper than the last; the camera
// travels a keyframed path driven by scroll, and *dwells* at each chapter while copy is read.

export const CHAPTER_DEPTH = 7;
const CH = (i: number) => -i * CHAPTER_DEPTH;

const KEYS: { pos: [number, number, number]; look: [number, number, number]; bg: string }[] = [
  { pos: [-0.9, 0.2, 5.4], look: [-1.3, 0, 0], bg: "#07060a" }, // 0 Prologue — the stone alone
  { pos: [2.4, CH(1) + 0.9, 5.6], look: [0, CH(1), 0], bg: "#0d0907" }, // 1 Earth — raw crystal in rock
  { pos: [-0.4, CH(2) + 0.6, 4.8], look: [1.3, CH(2), 0], bg: "#06070d" }, // 2 The Cut — geometry becomes light
  { pos: [0, CH(3) + 3.2, 6.8], look: [0, CH(3), 0], bg: "#05060a" }, // 3 Spectrum — the collection
  { pos: [-0.2, CH(4) + 0.4, 5.2], look: [-1.7, CH(4), 0], bg: "#0a0806" }, // 4 Provenance — the gold halo
  { pos: [0, CH(5) + 0.4, 5.6], look: [0, CH(5) + 0.3, 0], bg: "#08070a" }, // 5 Vault — invitation
];
export const CHAPTER_COUNT = KEYS.length;

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const tmpC = new THREE.Color();
const tmpD = new THREE.Color();

function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, scene, size } = useThree();
  // portrait screens: center the subject, pull back, and lift it above the bottom-aligned copy
  const narrow = size.width < size.height;
  const look = useRef(new THREE.Vector3());
  const pos = useRef(new THREE.Vector3(...KEYS[0].pos));
  const bg = useRef(new THREE.Color(KEYS[0].bg));

  useFrame((_, dt) => {
    const f = scrollState.progress * (KEYS.length - 1);
    const i = Math.min(KEYS.length - 2, Math.floor(f));
    // dwell: hold still for the first and last 20% of each segment, glide in between
    const t = smooth(0.2, 0.8, f - i);
    const a = KEYS[i];
    const b = KEYS[i + 1];

    tmpA.set(...a.pos).lerp(tmpB.set(...b.pos), t);
    if (narrow) {
      tmpA.x *= 0.15;
      tmpA.z *= 1.55;
    }
    tmpA.x += pointerState.x * 0.35;
    tmpA.y += pointerState.y * 0.2;
    const k = reduced ? 1 : 1 - Math.pow(0.0015, dt); // frame-rate independent damping
    pos.current.lerp(tmpA, k);
    tmpB.set(...a.look).lerp(tmpA.set(...b.look), t);
    if (narrow) {
      tmpB.x *= 0.15;
      tmpB.y -= 1.1;
    }
    look.current.lerp(tmpB, k);
    camera.position.copy(pos.current);
    camera.lookAt(look.current);

    tmpC.set(a.bg).lerp(tmpD.set(b.bg), t);
    bg.current.lerp(tmpC, k);
    (scene.background as THREE.Color).copy(bg.current);
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(bg.current);
  });
  return null;
}

/** 0 — Prologue: the protagonist stone. */
function HeroStone({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const hero = GEMS[0];
  useFrame((state, dt) => {
    if (!ref.current) return;
    const spin = reduced ? 0.05 : 0.25 + Math.min(2, Math.abs(scrollState.velocity) * 0.02);
    ref.current.rotation.y += dt * spin;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15 + 0.35;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });
  return <Gem ref={ref} cut={hero.cut} color={hero.color} ior={hero.ior} dispersion={hero.dispersion} scale={0.95} />;
}

/** 1 — Earth: shards of host rock orbit a rough crystal. */
function EarthChapter() {
  const group = useRef<THREE.Group>(null);
  const crystal = useMemo(() => createCrystalGeometry(), []);
  const shards = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
        const r = 2 + Math.random() * 2.6;
        return {
          p: [Math.cos(a) * r, (Math.random() - 0.5) * 3.2, Math.sin(a) * r - 1] as [number, number, number],
          s: 0.15 + Math.random() * 0.5,
          rot: [Math.random() * 3, Math.random() * 3, 0] as [number, number, number],
        };
      }),
    [],
  );
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.05;
  });
  return (
    <group position={[0, CH(1), 0]}>
      <group ref={group}>
        {shards.map((s, i) => (
          <mesh key={i} position={s.p} rotation={s.rot} scale={s.s}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#2a211b" roughness={0.92} metalness={0.15} flatShading />
          </mesh>
        ))}
      </group>
      <mesh geometry={crystal} rotation={[0.25, 0, 0.35]} scale={0.9}>
        <meshPhysicalMaterial
          color="#6d8be0"
          roughness={0.38}
          transmission={0.75}
          thickness={1.5}
          ior={1.77}
          attenuationColor="#2f5bd3"
          attenuationDistance={0.8}
          envMapIntensity={1.2}
        />
      </mesh>
      <pointLight position={[0, 2.5, 2]} intensity={6} color="#ffb070" distance={8} />
    </group>
  );
}

/** 2 — The Cut: a wireframe of the facet plan collapses onto the finished stone. */
function CutChapter() {
  const wire = useRef<THREE.LineSegments>(null);
  const stone = useRef<THREE.Mesh>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(createGemGeometry("round"), 1), []);
  useFrame((state, dt) => {
    // local progress through this chapter (−0.5 … +0.5 around the dwell)
    const local = scrollState.progress * (CHAPTER_COUNT - 1) - 2;
    const c = smooth(-0.6, 0.15, local); // 0 = blueprint, 1 = cut
    if (wire.current) {
      const s = 2.0 - c * 0.95;
      wire.current.scale.setScalar(s);
      wire.current.rotation.y += dt * (0.6 - c * 0.4);
      (wire.current.material as THREE.LineBasicMaterial).opacity = 0.85 - c * 0.6;
    }
    if (stone.current) {
      stone.current.scale.setScalar(0.01 + c * 1.05);
      stone.current.rotation.y = wire.current?.rotation.y ?? 0;
      stone.current.rotation.x = 0.4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });
  const g = GEMS[11];
  return (
    <group position={[0, CH(2), 0]}>
      <lineSegments ref={wire} geometry={edges} rotation={[0.4, 0, 0]}>
        <lineBasicMaterial color="#c9a45c" transparent opacity={0.85} />
      </lineSegments>
      <Gem ref={stone} cut="round" color={g.color} ior={g.ior} dispersion={0.06} />
    </group>
  );
}

/** 3 — Spectrum: the collection as a slowly turning constellation; hover a stone to name it. */
function SpectrumChapter({ reduced }: { reduced: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const picks = useMemo(() => [GEMS[0], GEMS[1], GEMS[2], GEMS[3], GEMS[6], GEMS[9], GEMS[4], GEMS[7]], []);
  const [hover, setHover] = useState<number | null>(null);
  useFrame((_, dt) => {
    if (!ring.current) return;
    const local = scrollState.progress * (CHAPTER_COUNT - 1) - 3;
    const target = local * Math.PI * 0.8;
    ring.current.rotation.y += (target - ring.current.rotation.y) * Math.min(1, dt * (reduced ? 20 : 3));
  });
  return (
    <group position={[0, CH(3), 0]}>
      <group ref={ring}>
        {picks.map((g, i) => {
          const a = (i / picks.length) * Math.PI * 2;
          return (
            <group key={g.slug} position={[Math.cos(a) * 2.8, Math.sin(a * 2) * 0.25, Math.sin(a) * 2.8]}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHover(i);
                  document.body.dataset.cursor = "view";
                }}
                onPointerOut={() => {
                  setHover(null);
                  delete document.body.dataset.cursor;
                }}
                onClick={() => (window.location.href = `/gem/${g.slug}`)}
                visible={false}
              >
                <sphereGeometry args={[0.75, 12, 12]} />
              </mesh>
              <SpinningGem gemIndex={GEMS.indexOf(g)} active={hover === i} />
              {hover === i && (
                <Html center position={[0, 1.05, 0]} zIndexRange={[20, 0]} className="gem-label">
                  <span>{g.species}</span>
                  <em>{g.carat.toFixed(2)} ct · {g.origin.split(",").pop()?.trim()}</em>
                </Html>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

function SpinningGem({ gemIndex, active }: { gemIndex: number; active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const g = GEMS[gemIndex];
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * (active ? 1.6 : 0.4);
    const s = THREE.MathUtils.lerp(ref.current.scale.x, active ? 0.78 : 0.55, Math.min(1, dt * 8));
    ref.current.scale.setScalar(s);
  });
  return (
    <Gem ref={ref} cut={g.cut} color={g.color} ior={g.ior} dispersion={g.dispersion} detail="low" scale={0.55} rotation={[0.5, 0, 0]} />
  );
}

/** 4 — Provenance: gold rings of verification orbit the stone. */
function ProvenanceChapter() {
  const rings = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!rings.current) return;
    rings.current.children.forEach((r, i) => {
      r.rotation.x += dt * (0.15 + i * 0.07);
      r.rotation.y += dt * (0.1 + i * 0.05);
    });
  });
  const g = GEMS[2];
  return (
    <group position={[0, CH(4), 0]}>
      <group ref={rings}>
        {[1.5, 1.85, 2.2].map((r, i) => (
          <mesh key={r} rotation={[i, i * 0.7, 0]}>
            <torusGeometry args={[r, 0.008 + i * 0.003, 8, 160]} />
            <meshStandardMaterial color="#c9a45c" metalness={1} roughness={0.25} emissive="#5a3f12" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>
      <Gem cut={g.cut} color={g.color} ior={g.ior} dispersion={g.dispersion} scale={0.95} rotation={[0.5, 0.4, 0]} />
    </group>
  );
}

/** 5 — Vault: the stone rises into a single shaft of light. */
function VaultChapter() {
  const ref = useRef<THREE.Mesh>(null);
  const g = GEMS[3];
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.35;
    ref.current.position.y = 1.55 + Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });
  return (
    <group position={[0, CH(5), 0]}>
      <Gem ref={ref} cut={g.cut} color={g.color} ior={g.ior} dispersion={g.dispersion} scale={0.5} rotation={[0.45, 0, 0]} />
      <mesh position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.6, 64]} />
        <meshBasicMaterial color="#c9a45c" transparent opacity={0.04} />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.35, 1.6, 8, 48, 1, true]} />
        <meshBasicMaterial color="#ffe3b0" transparent opacity={0.018} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function Experience({ onReady }: { onReady?: () => void }) {
  const reduced = prefersReducedMotion();
  const [dpr, setDpr] = useState<[number, number]>([1, 1.75]);
  return (
    <Canvas
      className="experience-canvas"
      aria-hidden
      dpr={dpr}
      camera={{ fov: 38, near: 0.1, far: 60, position: KEYS[0].pos }}
      gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      eventSource={typeof document !== "undefined" ? (document.getElementById("journey") ?? undefined) : undefined}
      eventPrefix="client"
      onCreated={({ scene }) => {
        scene.background = new THREE.Color(KEYS[0].bg);
        scene.fog = new THREE.Fog(KEYS[0].bg, 7, 17);
        requestAnimationFrame(() => onReady?.());
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr([1, 1.15])} onIncline={() => setDpr([1, 1.75])} />
      <AdaptiveDpr pixelated={false} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      <Suspense fallback={null}>
        <GemStudio />
        <CameraRig reduced={reduced} />
        <HeroStone reduced={reduced} />
        <EarthChapter />
        <CutChapter />
        <SpectrumChapter reduced={reduced} />
        <ProvenanceChapter />
        <VaultChapter />
        {!reduced && <Particles />}
      </Suspense>
    </Canvas>
  );
}
