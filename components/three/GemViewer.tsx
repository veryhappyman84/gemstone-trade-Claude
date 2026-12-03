"use client";
import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Gem, GemStudio } from "./Gem";
import type { Gem as GemT } from "@/lib/catalog";
import { prefersReducedMotion } from "@/lib/motion";

type Light = "studio" | "daylight" | "candle";
const LIGHTS: Record<Light, { bg: string; key: string; label: string }> = {
  studio: { bg: "#08070b", key: "#ffffff", label: "Studio" },
  daylight: { bg: "#10131a", key: "#dbe7ff", label: "Daylight" },
  candle: { bg: "#120b06", key: "#ffb36b", label: "Candlelight" },
};

function Turntable({ gem, auto }: { gem: GemT; auto: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current && auto) ref.current.rotation.y += dt * 0.3;
  });
  return <Gem ref={ref} cut={gem.cut} color={gem.color} ior={gem.ior} dispersion={gem.dispersion} scale={0.85} rotation={[0.9, 0, 0]} />;
}

// Product viewer: drag to orbit, three lighting moods so buyers can judge color shift.
export default function GemViewer({ gem }: { gem: GemT }) {
  const [light, setLight] = useState<Light>("studio");
  const reduced = prefersReducedMotion();
  const L = LIGHTS[light];
  return (
    <div className="viewer">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 32, position: [0, 0.8, 5.6] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        aria-label={`Interactive 3D view of ${gem.name}, ${gem.species}`}
        role="img"
      >
        <color attach="background" args={[L.bg]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[2, 4, 3]} intensity={1.5} color={L.key} />
        <Suspense fallback={null}>
          <GemStudio warm={light === "candle"} />
          <Turntable gem={gem} auto={!reduced} />
          <ContactShadows position={[0, -1.25, 0]} opacity={0.5} scale={6} blur={2.6} far={2} color="#000" />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={3} maxDistance={7} enableDamping />
      </Canvas>
      <div className="viewer-controls" role="group" aria-label="Lighting">
        {(Object.keys(LIGHTS) as Light[]).map((k) => (
          <button key={k} className={k === light ? "chip is-active" : "chip"} onClick={() => setLight(k)} aria-pressed={k === light}>
            {LIGHTS[k].label}
          </button>
        ))}
      </div>
      <p className="viewer-hint">Drag to turn · Scroll to zoom</p>
    </div>
  );
}
