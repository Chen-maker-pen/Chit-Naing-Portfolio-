import * as THREE from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import outfitBlack from "./outfit-black.json";

export const CAP_HEIGHT = 0.712;

export interface Glyph {
  geometry: THREE.BufferGeometry;
  advance: number;
}

/** One 3D letter per character in the font file, centred so letters spin around their middle. */
export function buildGlyphs() {
  const font = new Font(outfitBlack as unknown as FontData);
  const glyphs = new Map<string, Glyph>();
  for (const [char, { ha }] of Object.entries(outfitBlack.glyphs)) {
    const geometry = new TextGeometry(char, {
      font,
      size: 1,
      depth: 0.24,
      curveSegments: 10,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.018,
      bevelSegments: 4,
    });
    const advance = ha / outfitBlack.resolution;
    geometry.translate(-advance / 2, -CAP_HEIGHT / 2, -0.12);
    glyphs.set(char, { geometry, advance: advance + 0.02 });
  }
  return glyphs;
}

export type Glyphs = ReturnType<typeof buildGlyphs>;
