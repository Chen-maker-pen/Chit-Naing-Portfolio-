import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { siteAudio } from "../lib/siteAudio";
import { CAP_HEIGHT, type Glyphs } from "./glyphs";
import type { Layout } from "./layout";
import { createFaceMaterial, createPortraitMaterial, createSparkMaterial } from "./materials";
import { PORTRAIT_PHOTO } from "./portrait";
import {
  FLIGHT,
  HOME_AT,
  LETTERS,
  PORTRAIT,
  SPLIT,
  WORDS,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  progress,
} from "./timeline";
import type { WorldClock } from "./World";

useTexture.preload(PORTRAIT_PHOTO.url);

const ROW_GAP = 0.2;
const FACE_Z = 0.17;
const SPARKS_PER_LETTER = 26;

interface HomeSetProps {
  clock: RefObject<WorldClock>;
  layout: Layout;
  glyphs: Glyphs;
  side: THREE.Material;
  glow: THREE.Texture;
}

/** SOFTWARE ENGINEER around the portrait: it is built up by the intro and then stays as the home page. */
export default function HomeSet({ clock, layout, glyphs, side, glow }: HomeSetProps) {
  const { size, viewport } = useThree();
  const photo = useTexture(PORTRAIT_PHOTO.url);

  const previous = useRef(0);
  const root = useRef<THREE.Group>(null!);
  const text = useRef<THREE.Group>(null!);
  const portrait = useRef<THREE.Mesh>(null!);
  const halo = useRef<THREE.Mesh>(null!);
  const flash = useRef<THREE.Mesh>(null!);
  const letterRefs = useRef<(THREE.Mesh | null)[]>([]);

  const assets = useMemo(() => {
    const faces = LETTERS.map(createFaceMaterial);
    const rows = WORDS.map((word) => {
      const advances = [...word].map((char) => glyphs.get(char)!.advance);
      return { advances, width: advances.reduce((a, b) => a + b, 0) };
    });
    // Both words are set to the same width so they read as one block.
    const blockWidth = Math.max(...rows.map((row) => row.width));
    const slots = LETTERS.map(({ row, col }) => {
      const { advances, width } = rows[row];
      const extra = (blockWidth - width) / (advances.length - 1);
      const sum = (count: number) => advances.slice(0, count).reduce((a, b) => a + b + extra, 0);
      return {
        x: sum(col) + advances[col] / 2 - blockWidth / 2,
        y: (row === 0 ? 1 : -1) * (CAP_HEIGHT + ROW_GAP) * 0.5,
        half: col < advances.length / 2 ? -1 : 1,
        // Distance from the block's centre to where this word breaks in two.
        breakAt: sum(advances.length / 2) - extra / 2 - blockWidth / 2,
      };
    });

    const count = LETTERS.length * SPARKS_PER_LETTER;
    const origin = new Float32Array(count * 3);
    const velocity = new Float32Array(count * 3);
    const birth = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const letter = Math.floor(i / SPARKS_PER_LETTER);
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4.5;
      origin.set([slots[letter].x + Math.cos(angle) * 0.25, slots[letter].y + Math.sin(angle) * 0.3, FACE_Z], i * 3);
      velocity.set([Math.cos(angle) * speed, Math.sin(angle) * speed, Math.random() * 3], i * 3);
      birth[i] = LETTERS[letter].impact;
    }
    const sparks = new THREE.BufferGeometry();
    sparks.setAttribute("position", new THREE.BufferAttribute(origin, 3));
    sparks.setAttribute("velocity", new THREE.BufferAttribute(velocity, 3));
    sparks.setAttribute("birth", new THREE.BufferAttribute(birth, 1));

    return { faces, slots, sparks, sparkMaterial: createSparkMaterial(), portraitMaterial: createPortraitMaterial() };
  }, [glyphs]);

  useEffect(() => {
    photo.colorSpace = THREE.SRGBColorSpace;
    photo.anisotropy = 4;
    photo.needsUpdate = true;
    assets.portraitMaterial.uniforms.uMap.value = photo;
  }, [photo, assets]);

  useEffect(
    () => () => {
      assets.faces.forEach((face) => face.dispose());
      assets.sparks.dispose();
      assets.sparkMaterial.dispose();
      assets.portraitMaterial.dispose();
    },
    [assets],
  );

  useFrame(() => {
    const { introTime: t, home, elapsed } = clock.current;
    const before = previous.current;
    previous.current = t;
    // Skipping jumps far ahead: that must not fire every sound at once.
    const crossed = (at: number) => before < at && t >= at && t - before < 0.2;

    root.current.visible = home > 0;
    if (home === 0) return;
    root.current.position.y = window.scrollY * layout.unitsPerPx;

    const split = easeInOutCubic(progress(t, SPLIT.start, SPLIT.duration));
    text.current.position.y = layout.textY * split;

    LETTERS.forEach(({ impact, row }, i) => {
      const mesh = letterRefs.current[i];
      if (!mesh) return;
      const slot = assets.slots[i];
      const flight = progress(t, impact - FLIGHT, FLIGHT);
      // Leaving for another page, the letters lift off one after another; coming back they land again.
      const landed = easeOutCubic(clamp01(home * 1.6 - (i / LETTERS.length) * 0.6));
      const away = Math.max(1 - flight ** 2.2, 1 - landed);
      const since = t - impact;
      const settle = since > 0 ? Math.exp(-9 * since) * Math.sin(since * 34) : 0;
      const spin = i % 2 ? 1 : -1;
      const x = slot.x + (layout.wide ? ((slot.half * layout.gap) / 2 - slot.breakAt) * split : 0);

      mesh.visible = flight > 0 && landed > 0;
      mesh.position.set(
        x * (1 + away * 0.5),
        slot.y + away * (row === 0 ? 1.1 : -0.9),
        away * layout.distance * 0.92 - settle * 0.3,
      );
      mesh.rotation.set(away * 2.2 * spin + settle * 0.22, away * -3.4 * spin + settle * 0.12, away * 0.7 * spin);

      const { uFlash, uSheen } = assets.faces[i].uniforms;
      uFlash.value = since > 0 ? Math.exp(-7 * since) * 0.9 : 0;
      // One sweep of light when the scene is complete, then another every few seconds.
      const sweep = t < HOME_AT + 1.4 ? progress(t, HOME_AT - 0.1, 1.3) : ((elapsed % 7) / 7) * 5;
      uSheen.value = -7 + Math.min(sweep, 1) * 15;

      if (crossed(impact)) {
        clock.current.beat = 1;
        flash.current.position.set(slot.x, slot.y, -0.4);
        siteAudio.letter(i, THREE.MathUtils.clamp(slot.x / 4, -0.8, 0.8));
      }
    });

    assets.sparkMaterial.uniforms.uTime.value = t;
    assets.sparkMaterial.uniforms.uScale.value = 0.075 * size.height * viewport.dpr;

    const rise = easeOutCubic(progress(t, PORTRAIT.start, PORTRAIT.duration * 0.75));
    const presence = easeInOutCubic(home);
    const { uReveal, uOpacity } = assets.portraitMaterial.uniforms;
    uOpacity.value = progress(t, PORTRAIT.start, 0.3) * presence;
    uReveal.value = easeInOutCubic(progress(t, PORTRAIT.start + 0.25, PORTRAIT.duration - 0.25));
    portrait.current.visible = uOpacity.value > 0;
    portrait.current.position.y = layout.portraitY - (1 - rise) * 1.6 - (1 - presence) * 0.8;
    portrait.current.position.z = 0.45 - (1 - presence) * 3;

    (flash.current.material as THREE.MeshBasicMaterial).opacity = t < HOME_AT ? clock.current.beat * 0.75 : 0;
    (halo.current.material as THREE.MeshBasicMaterial).opacity =
      rise * presence * (0.55 + 0.08 * Math.sin(elapsed * 2.4));

    if (crossed(PORTRAIT.start - 0.15)) siteAudio.whoosh();
    if (crossed(HOME_AT)) {
      clock.current.beat = 0.9;
      siteAudio.finale();
    }
  });

  return (
    <group ref={root}>
      <mesh ref={halo} position={[0, layout.haloY, -0.9]}>
        <planeGeometry args={[layout.haloSize * 1.25, layout.haloSize]} />
        <meshBasicMaterial map={glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      <group ref={text}>
        <mesh ref={flash}>
          <planeGeometry args={[3.4, 3.4]} />
          <meshBasicMaterial map={glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
        {LETTERS.map(({ char }, i) => (
          <mesh
            key={i}
            ref={(mesh) => {
              letterRefs.current[i] = mesh;
            }}
            geometry={glyphs.get(char)!.geometry}
            material={[assets.faces[i], side]}
            visible={false}
          />
        ))}
        <points geometry={assets.sparks} material={assets.sparkMaterial} frustumCulled={false} />
      </group>

      <mesh ref={portrait} position={[0, layout.portraitY, 0.45]} material={assets.portraitMaterial} visible={false} renderOrder={2}>
        <planeGeometry args={[layout.portraitWidth, layout.portraitHeight]} />
      </mesh>
    </group>
  );
}
