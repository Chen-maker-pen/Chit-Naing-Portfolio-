import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useTexture } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import * as THREE from "three";
import { siteAudio } from "../lib/siteAudio";
import { INK, PAPER } from "../theme";
import { CAP_HEIGHT, DEPTH, buildGlyphs } from "./glyphs";
import { FOV, getLayout } from "./layout";
import { PORTRAIT_PHOTO } from "./portrait";
import {
  FLIGHT,
  HOME_AT,
  INTRO_END,
  LETTERS,
  PORTAL,
  PORTRAIT,
  SPLIT,
  WORDS,
  easeInOutCubic,
  easeOutCubic,
  progress,
} from "./timeline";

useTexture.preload(PORTRAIT_PHOTO.url);

const ROW_GAP = 0.17;
const WALL_Z = -0.55;
/** The camera stops inside the O, where only the paper behind it can be seen. */
const DIVE_END_Z = 0.02;

const portraitVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Starts as an ink silhouette, like a paper cut-out. The untouched photo is uncovered from below.
const portraitFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uInk;
  uniform float uReveal;
  varying vec2 vUv;
  void main() {
    vec4 photo = texture2D(uMap, vUv);
    float line = mix(-0.05, 1.05, uReveal) + (vUv.x - 0.5) * 0.12;
    gl_FragColor = vec4(mix(uInk, photo.rgb, step(vUv.y, line)), photo.a);
    #include <colorspace_fragment>
  }
`;

export const HAS_MOUSE = window.matchMedia("(hover: hover)").matches;

interface HeroSceneProps {
  /** The intro is running. When false the scene is simply complete. */
  introPlaying: boolean;
  introDone: boolean;
  /** How far the hero has been scrolled, 0 to 1. */
  scroll: MotionValue<number>;
  onReady: () => void;
  onIntroDone: () => void;
}

function Stage({ introPlaying, introDone, scroll, onReady, onIntroDone }: HeroSceneProps) {
  const { gl, scene, camera, size } = useThree();
  const layout = useMemo(() => getLayout(size.width, size.height), [size.width, size.height]);
  const photo = useTexture(PORTRAIT_PHOTO.url);

  const time = useRef({ intro: introDone ? INTRO_END : 0, elapsed: 0, beat: 0, dive: 0 });
  const text = useRef<THREE.Group>(null!);
  const portrait = useRef<THREE.Mesh>(null!);
  const paper = useRef<THREE.Mesh>(null!);
  const letters = useRef<(THREE.Mesh | null)[]>([]);
  const lean = useRef(new THREE.Vector2());

  const assets = useMemo(() => {
    const glyphs = buildGlyphs();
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
    return {
      glyphs,
      slots,
      blockWidth,
      face: new THREE.MeshStandardMaterial({ color: INK, roughness: 0.42 }),
      side: new THREE.MeshStandardMaterial({ color: "#c98500", roughness: 0.8 }),
      portrait: new THREE.ShaderMaterial({
        vertexShader: portraitVertex,
        fragmentShader: portraitFragment,
        uniforms: { uMap: { value: null }, uInk: { value: new THREE.Color(INK) }, uReveal: { value: 0 } },
        transparent: true,
        depthWrite: false,
      }),
    };
  }, []);

  useEffect(() => {
    photo.colorSpace = THREE.SRGBColorSpace;
    photo.anisotropy = 4;
    photo.needsUpdate = true;
    assets.portrait.uniforms.uMap.value = photo;
  }, [photo, assets]);

  useEffect(
    () => () => {
      assets.glyphs.forEach(({ geometry }) => geometry.dispose());
      assets.face.dispose();
      assets.side.dispose();
      assets.portrait.dispose();
    },
    [assets],
  );

  // Compile every shader up front so the first letter does not stutter.
  useEffect(() => {
    gl.compile(scene, camera);
    onReady();
  }, [gl, scene, camera, onReady]);

  useFrame((state, delta) => {
    const now = time.current;
    // A slow frame must not skip letters or their sounds.
    const step = Math.min(delta, 1 / 20);
    now.elapsed += step;
    const before = now.intro;
    if (introDone && before < HOME_AT) now.intro = INTRO_END; // skipped
    else if (introPlaying || introDone) now.intro = Math.min(INTRO_END, before + step);
    const t = now.intro;
    if (before < HOME_AT && t >= HOME_AT && !introDone) onIntroDone();
    // Skipping jumps far ahead: that must not fire every sound at once.
    const crossed = (at: number) => before < at && t >= at && t - before < 0.2;

    const scale = layout.textWidth / assets.blockWidth;
    const split = easeInOutCubic(progress(t, SPLIT.start, SPLIT.duration));
    const slotX = (i: number) => {
      const slot = assets.slots[i];
      return slot.x + (layout.wide ? ((slot.half * layout.gap) / 2 / scale - slot.breakAt) * split : 0);
    };
    text.current.position.y = layout.textY * split;
    text.current.scale.setScalar(scale);

    const dive = scroll.get();
    if (now.dive < 0.35 && dive >= 0.35) siteAudio.whoosh();
    if (now.dive < 0.66 && dive >= 0.66) siteAudio.arrive();
    now.dive = dive;

    LETTERS.forEach(({ impact, row }, i) => {
      const mesh = letters.current[i];
      if (!mesh) return;
      const slot = assets.slots[i];
      const away = 1 - progress(t, impact - FLIGHT, FLIGHT) ** 2.2;
      const since = t - impact;
      const settle = since > 0 ? Math.exp(-9 * since) * Math.sin(since * 34) : 0;
      const spin = i % 2 ? 1 : -1;
      const x = slotX(i);
      // The other letters tumble aside as the camera heads for the O.
      const scatter = i === PORTAL ? 0 : easeInOutCubic(progress(dive, 0.12 + (i % 5) * 0.03, 0.6));
      mesh.visible = away < 1;
      mesh.position.set(
        x * (1 + away * 0.5) + scatter * (x - slotX(PORTAL) || spin) * 0.9,
        slot.y + away * (row === 0 ? 1.1 : -0.9) + scatter * (row === 0 ? 0.9 : -1.1),
        away * layout.distance * 0.92 - settle * 0.3 + scatter * (1 + (i % 4) * 0.7),
      );
      mesh.rotation.set(
        away * 2.2 * spin + settle * 0.22 + scatter * 1.3 * spin,
        away * -3.4 * spin + settle * 0.12 + scatter * -1.7 * spin,
        (away + scatter) * 0.7 * spin,
      );
      if (crossed(impact)) {
        now.beat = 1;
        siteAudio.letter(i, THREE.MathUtils.clamp(slot.x / 4, -0.8, 0.8));
      }
    });
    now.beat *= Math.exp(-11 * step);

    const rise = easeOutCubic(progress(t, PORTRAIT.start, PORTRAIT.duration * 0.75));
    const drop = easeInOutCubic(progress(dive, 0.05, 0.5));
    assets.portrait.uniforms.uReveal.value = easeInOutCubic(
      progress(t, PORTRAIT.start + 0.3, PORTRAIT.duration - 0.3),
    );
    portrait.current.visible = rise > 0 && drop < 1;
    portrait.current.position.y = layout.portraitY - (1 - rise + drop) * layout.portraitHeight * 1.05;
    if (crossed(PORTRAIT.start - 0.15)) siteAudio.whoosh();
    if (crossed(HOME_AT)) {
      now.beat = 0.8;
      siteAudio.finale();
    }

    // The camera closes in on the O by a constant factor per scroll step, so the speed feels even.
    const portalX = slotX(PORTAL) * scale;
    const portalY = text.current.position.y + assets.slots[PORTAL].y * scale;
    paper.current.position.x = slotX(PORTAL);
    paper.current.visible = dive > 0;
    const zoom = easeInOutCubic(dive);
    const near = 0.12;
    const z = (layout.distance + near) * (near / (layout.distance + near)) ** zoom - near;
    const cameraZ = THREE.MathUtils.lerp(z, DIVE_END_Z, progress(zoom, 0.8, 0.2));
    // How far the camera still is from being straight in front of the O.
    const aside = (1 - zoom) ** 3 * Math.min(1, cameraZ / layout.distance);
    const ease = 1 - Math.exp(-4 * step);
    if (HAS_MOUSE) lean.current.lerp(state.pointer, ease);
    const calm = 1 - zoom;
    const reach = calm * Math.min(1, cameraZ / layout.distance);
    // The camera leans with the mouse, turning so that the middle of the scene stays where it is.
    const leanX = lean.current.x * 0.9 * reach;
    const leanY = lean.current.y * 0.45 * reach;
    camera.position.set(
      portalX * (1 - aside) + leanX + Math.sin(now.elapsed * 91) * now.beat * 0.05,
      portalY * (1 - aside) + leanY + Math.cos(now.elapsed * 77) * now.beat * 0.05,
      cameraZ,
    );
    camera.rotation.set(-Math.atan(leanY / layout.distance), Math.atan(leanX / layout.distance), zoom * 0.15 * calm * 4);
  });

  return (
    <>
      <Environment resolution={64} frames={1}>
        <color attach="background" args={["#8a8a8a"]} />
        <Lightformer position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[12, 4, 1]} intensity={3} />
        <Lightformer position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[5, 4, 1]} intensity={2} />
      </Environment>
      <directionalLight
        position={[-3.5, 5, 7]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-radius={5}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-far={22}
      />
      {/* A wall that only shows the shadows; its colour is the page behind the canvas. */}
      <mesh position-z={WALL_Z} receiveShadow>
        <planeGeometry args={[60, 40]} />
        <shadowMaterial color="#6b3f00" opacity={0.42} />
      </mesh>

      <group ref={text}>
        <mesh ref={paper} position={[0, assets.slots[PORTAL].y, -DEPTH / 2 - 0.02]} visible={false}>
          <circleGeometry args={[0.31, 48]} />
          <meshBasicMaterial color={PAPER} />
        </mesh>
        {LETTERS.map(({ char }, i) => (
          <mesh
            key={i}
            ref={(mesh) => {
              letters.current[i] = mesh;
            }}
            geometry={assets.glyphs.get(char)!.geometry}
            material={[assets.face, assets.side]}
            castShadow
            visible={false}
          />
        ))}
      </group>

      <mesh ref={portrait} position={[0, layout.portraitY, 0.45]} material={assets.portrait} visible={false} renderOrder={2}>
        <planeGeometry args={[layout.portraitWidth, layout.portraitHeight]} />
      </mesh>
    </>
  );
}

/** SOFTWARE ENGINEER around the portrait. The intro builds it up; scrolling flies through the O. */
export default function HeroScene({ active, ...props }: HeroSceneProps & { active: boolean }) {
  return (
    <Canvas
      flat
      shadows="soft"
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, 9], near: 0.01, far: 40 }}
      eventSource={document.documentElement}
      eventPrefix="client"
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Stage {...props} />
      </Suspense>
    </Canvas>
  );
}
