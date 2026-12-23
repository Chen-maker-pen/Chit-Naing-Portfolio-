import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { siteAudio } from "../lib/siteAudio";
import type { Glyphs } from "./glyphs";
import type { Layout } from "./layout";
import { createFaceMaterial } from "./materials";
import { TURN, easeOutCubic, progress } from "./timeline";
import type { WorldClock } from "./World";

const SPACE = 0.34;

interface PageTitleProps {
  word: string;
  /** 1 when moving forward through the pages, -1 when going back. */
  direction: number;
  clock: RefObject<WorldClock>;
  layout: Layout;
  glyphs: Glyphs;
  side: THREE.Material;
}

/** The next page's name: it lands letter by letter, then bursts past the camera to let the page through. */
export default function PageTitle({ word, direction, clock, layout, glyphs, side }: PageTitleProps) {
  const previous = useRef(0);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);

  const letters = useMemo(() => {
    let cursor = 0;
    const placed = [];
    for (const char of word) {
      if (char === " ") {
        cursor += SPACE;
        continue;
      }
      const { geometry, advance } = glyphs.get(char)!;
      placed.push({ geometry, x: cursor + advance / 2, face: createFaceMaterial() });
      cursor += advance;
    }
    return placed.map((letter) => ({ ...letter, x: letter.x - cursor / 2 }));
  }, [word, glyphs]);

  useEffect(() => () => letters.forEach(({ face }) => face.dispose()), [letters]);

  useFrame(() => {
    const t = clock.current.turnTime;
    const before = previous.current;
    previous.current = t;

    letters.forEach(({ x, face }, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      const order = direction > 0 ? i : letters.length - 1 - i;
      const impact = TURN.firstLetter + order * TURN.letterStep;
      const flight = progress(t, impact - TURN.flight, TURN.flight);
      const away = 1 - flight ** 2;
      const since = t - impact;
      const settle = since > 0 ? Math.exp(-10 * since) * Math.sin(since * 34) : 0;
      const burst = progress(t, TURN.burst, TURN.burstDuration) ** 2;
      const spin = i % 2 ? 1 : -1;

      mesh.visible = flight > 0 && burst < 1;
      mesh.position.set(
        x * (1 + burst * 1.8) + direction * away * 5,
        burst * spin * 1.6 + away * spin * 0.8,
        -away * 9 - settle * 0.25 + burst * layout.distance,
      );
      mesh.rotation.set(settle * 0.2 + burst * spin, direction * away * 3.2 + burst * spin * 1.4, away * spin * 0.6);
      face.uniforms.uFlash.value = since > 0 ? Math.exp(-8 * since) * 0.8 : 0;
      face.uniforms.uSheen.value = -5 + easeOutCubic(progress(t, 0.8, 0.5)) * 10;

      if (before < impact && t >= impact) {
        clock.current.beat = Math.max(clock.current.beat, 0.55);
        siteAudio.title(order, THREE.MathUtils.clamp(x / 4, -0.7, 0.7));
      }
    });
  });

  return (
    <group scale={layout.titleScale}>
      {letters.map(({ geometry, face }, i) => (
        <mesh
          key={i}
          ref={(mesh) => {
            meshes.current[i] = mesh;
          }}
          geometry={geometry}
          material={[face, side]}
          visible={false}
        />
      ))}
    </group>
  );
}
