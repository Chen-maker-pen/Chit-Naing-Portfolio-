import * as THREE from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import archivoBlack from "./archivo-black.json";

export const CAP_HEIGHT = 0.686;
export const DEPTH = 0.26;

export interface Glyph {
  geometry: THREE.BufferGeometry;
  advance: number;
}

/** One 3D letter per character in the font file, centred so letters spin around their middle. */
export function buildGlyphs() {
  const font = new Font(archivoBlack as unknown as FontData);
  const glyphs = new Map<string, Glyph>();
  for (const [char, { ha }] of Object.entries(archivoBlack.glyphs)) {
    const geometry = new TextGeometry(char, {
      font,
      size: 1,
      depth: DEPTH,
      curveSegments: 12,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    const advance = ha / archivoBlack.resolution;
    geometry.translate(-advance / 2, -CAP_HEIGHT / 2, -DEPTH / 2);
    glyphs.set(char, { geometry, advance });
  }
  return glyphs;
}

export type Glyphs = ReturnType<typeof buildGlyphs>;
