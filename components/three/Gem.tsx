"use client";
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { Environment, Lightformer } from "@react-three/drei";
import { createGemGeometry } from "@/lib/gemGeometry";
import type { Cut } from "@/lib/catalog";

export interface GemProps {
  cut: Cut;
  color: string;
  ior?: number;
  dispersion?: number;
  detail?: "high" | "low";
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

// Physically based gem: transmission + IOR + dispersion, tinted by Beer–Lambert attenuation.
export const Gem = forwardRef<THREE.Mesh, GemProps>(function Gem(
  { cut, color, ior = 1.77, dispersion = 0.018, detail = "high", scale = 1, position, rotation },
  ref,
) {
  const geometry = useMemo(() => createGemGeometry(cut, detail), [cut, detail]);
  const material = useMemo(() => {
    const c = new THREE.Color(color);
    const m = new THREE.MeshPhysicalMaterial({
      color: c,
      metalness: 0,
      roughness: 0.02,
      transmission: 0.62,
      thickness: 2.2,
      ior,
      dispersion: dispersion * 40, // three's dispersion is a perceptual strength, not the gemological value
      attenuationColor: c,
      attenuationDistance: 1.6,
      specularIntensity: 1,
      specularColor: new THREE.Color("#ffffff"),
      // a faint inner glow keeps body color legible against a near-black world
      emissive: c,
      emissiveIntensity: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0,
      iridescence: 0.25,
      iridescenceIOR: 1.6,
      envMapIntensity: 2.6,
      side: THREE.DoubleSide, // back faces render first: internal facet reflections
    });
    return m;
  }, [color, ior, dispersion]);

  return (
    <mesh
      ref={ref}
      geometry={geometry}
      material={material}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
});

// Procedural studio: softboxes and strip lights rendered into an env map. No HDR download needed.
export function GemStudio({ warm = false }: { warm?: boolean }) {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#17141d"]} />
      <Lightformer form="rect" intensity={5} position={[0, 4, 3]} scale={[6, 1.2, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={3} position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 0.6, 1]} />
      <Lightformer form="rect" intensity={3} position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 0.6, 1]} />
      <Lightformer form="rect" intensity={2} position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[5, 0.5, 1]} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Lightformer
          key={i}
          form="rect"
          intensity={2.2}
          position={[Math.cos(i) * 5, (i % 3) - 1, Math.sin(i) * 5]}
          rotation-y={-i + Math.PI / 2}
          scale={[0.35, 3, 1]}
          color={i % 2 ? "#ffffff" : warm ? "#ffd7a1" : "#dfe8ff"}
        />
      ))}
      <Lightformer form="ring" intensity={3} position={[0, 0, -5]} scale={3} color={warm ? "#ffd7a1" : "#d8e4ff"} />
      <Lightformer form="circle" intensity={2} position={[2, 3, -2]} scale={1.2} color="#c9a45c" />
    </Environment>
  );
}
