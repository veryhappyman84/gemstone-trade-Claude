import * as THREE from "three";
import type { Cut } from "./catalog";

// Procedural faceted gem geometry.
// A lathe profile (culet → girdle → crown → table) is revolved with few segments,
// then de-indexed so every triangle gets its own flat normal: that is what makes facets read.

const ROUND_PROFILE: [number, number][] = [
  [0.001, -0.86], // culet
  [0.52, -0.46], // lower pavilion break
  [1.0, -0.03], // girdle bottom
  [1.0, 0.03], // girdle top
  [0.8, 0.2], // crown break (star/kite facets)
  [0.56, 0.33], // table edge
  [0.001, 0.33], // table center
];

const STEP_PROFILE: [number, number][] = [
  [0.001, -0.6],
  [0.45, -0.42],
  [0.78, -0.22],
  [1.0, -0.03],
  [1.0, 0.03],
  [0.88, 0.14],
  [0.72, 0.26],
  [0.001, 0.26],
];

const cache = new Map<string, THREE.BufferGeometry>();

function lathe(profile: [number, number][], segments: number, phiStart = 0) {
  const pts = profile.map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, segments, phiStart);
}

export function createGemGeometry(cut: Cut, detail: "high" | "low" = "high"): THREE.BufferGeometry {
  const key = `${cut}-${detail}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const seg = detail === "high" ? 16 : 10;
  let g: THREE.BufferGeometry;

  switch (cut) {
    case "oval":
      g = lathe(ROUND_PROFILE, seg);
      g.scale(1.25, 1, 0.95);
      break;
    case "emerald":
      // octagonal step cut, elongated
      g = lathe(STEP_PROFILE, 8, Math.PI / 8);
      g.scale(1.3, 1.05, 0.95);
      break;
    case "cushion":
      g = lathe(ROUND_PROFILE, 8, Math.PI / 8);
      g.scale(1.02, 1, 1.02);
      break;
    case "pear": {
      g = lathe(ROUND_PROFILE, seg);
      const pos = g.attributes.position as THREE.BufferAttribute;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        if (v.x > 0) {
          const t = v.x; // 0..1
          v.x *= 1.0 + 0.7 * t;
          v.z *= 1.0 - 0.75 * t * t;
        }
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      g.translate(-0.3, 0, 0);
      break;
    }
    case "round":
    default:
      g = lathe(ROUND_PROFILE, seg);
  }

  const flat = g.index ? g.toNonIndexed() : g;
  flat.computeVertexNormals();
  flat.computeBoundingSphere();
  // stand the stone up: table faces the camera
  flat.rotateX(Math.PI / 2);
  cache.set(key, flat);
  return flat;
}

// Raw crystal: an elongated hexagonal prism with pyramidal terminations, for the "Earth" chapter.
export function createCrystalGeometry(): THREE.BufferGeometry {
  const key = "crystal";
  const hit = cache.get(key);
  if (hit) return hit;
  const g = lathe(
    [
      [0.001, -1.4],
      [0.5, -0.9],
      [0.55, 0.8],
      [0.001, 1.5],
    ],
    6,
  );
  const flat = g.toNonIndexed();
  const pos = flat.attributes.position as THREE.BufferAttribute;
  // subtle irregularity so it reads as natural, not machined
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    pos.setX(i, pos.getX(i) * (1 + 0.08 * Math.sin(y * 3.1)));
  }
  flat.computeVertexNormals();
  cache.set(key, flat);
  return flat;
}
