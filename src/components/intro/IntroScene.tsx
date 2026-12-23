import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import outfitBlack from "./outfit-black.json";
import { PORTRAIT_PHOTO } from "./portrait";
import type { IntroAudio } from "./introAudio";
import {
  EXIT_AT,
  EXIT_FADE,
  FLIGHT,
  LETTERS,
  NAME_AT,
  PORTRAIT,
  SPLIT,
  WORDS,
  easeInOutCubic,
  easeOutCubic,
  progress,
} from "./timeline";

useTexture.preload(PORTRAIT_PHOTO.url);

const FOV = 32;
const CAP_HEIGHT = 0.712;
const ROW_GAP = 0.2;
const FACE_Z = 0.17;
const FLOOR_Y = -2.3;

/** Where everything sits, in world units, for the current screen shape. */
function getLayout(aspect: number) {
  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const wide = aspect >= 1.15;
  // Wide: the words part around the portrait. Tall: the words sit above it.
  const width = wide ? 8.6 : 6.5;
  const minHeight = wide ? 4.5 : 8.6;
  const distance = Math.max(minHeight / 2 / tan, width / 2 / tan / aspect);
  const hairY = wide ? 1.5 : 0.6;
  const portraitHeight = (wide ? 1.5 : 2.8) / PORTRAIT_PHOTO.headHeight;
  return {
    distance,
    portraitHeight,
    portraitWidth: portraitHeight * PORTRAIT_PHOTO.aspect,
    portraitY: hairY + PORTRAIT_PHOTO.hairTop * portraitHeight - portraitHeight / 2,
    haloY: hairY - (wide ? 0.8 : 1.6),
    haloSize: wide ? 6 : 9,
    parts: wide,
    gap: 1.6,
    textY: wide ? hairY - 0.93 : hairY + 1.05,
  };
}

/** One geometry per distinct character, centred on x so letters spin around their middle. */
function buildGlyphs() {
  const font = new Font(outfitBlack as unknown as FontData);
  const glyphs = new Map<string, { geometry: THREE.BufferGeometry; advance: number }>();
  for (const char of new Set(WORDS.join(""))) {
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
    const advance = outfitBlack.glyphs[char as keyof typeof outfitBlack.glyphs].ha / outfitBlack.resolution;
    geometry.translate(-advance / 2, -CAP_HEIGHT / 2, -0.12);
    glyphs.set(char, { geometry, advance: advance + 0.02 });
  }
  return glyphs;
}

const faceVertex = /* glsl */ `
  varying vec3 vNormalView;
  varying float vHeight;
  varying vec2 vWorld;
  void main() {
    vNormalView = normalize(normalMatrix * normal);
    vHeight = position.y / ${CAP_HEIGHT} + 0.5;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xy;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// Chrome: a light sky, a hard dark horizon and a violet floor, shifted by how the letter is tilted.
const faceFragment = /* glsl */ `
  uniform float uFlash;
  uniform float uSheen;
  varying vec3 vNormalView;
  varying float vHeight;
  varying vec2 vWorld;
  void main() {
    float h = vHeight + vNormalView.y * 0.7 + vNormalView.x * 0.5;
    vec3 floorCol = mix(vec3(0.93, 0.90, 1.0), vec3(0.30, 0.14, 0.78), smoothstep(0.0, 0.47, h));
    vec3 skyCol = mix(vec3(0.40, 0.36, 0.58), vec3(0.96, 0.95, 1.0), smoothstep(0.5, 1.0, h));
    vec3 col = mix(floorCol, skyCol, smoothstep(0.485, 0.505, h));
    col *= 1.0 - 0.55 * exp(-pow((h - 0.49) * 22.0, 2.0));
    float sheen = exp(-pow((vWorld.x + vWorld.y * 0.45 - uSheen) * 2.4, 2.0));
    col += sheen * vec3(0.55, 0.5, 0.65) + uFlash * vec3(0.75, 0.6, 1.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const portraitVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Starts as a violet silhouette; a line of light travels up and uncovers the untouched photo.
const portraitFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec4 photo = texture2D(uMap, vUv);
    float line = mix(-0.15, 1.15, uReveal);
    float shown = 1.0 - smoothstep(line - 0.08, line, vUv.y);
    vec3 col = mix(vec3(0.06, 0.02, 0.17), photo.rgb, shown);
    col += exp(-pow((vUv.y - line) * 26.0, 2.0)) * vec3(0.45, 0.28, 1.0);
    float edge = smoothstep(0.0, 0.26, vUv.y) * smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);
    gl_FragColor = vec4(col, photo.a * edge * uOpacity);
    #include <colorspace_fragment>
  }
`;

const floorVertex = /* glsl */ `
  varying vec2 vFloor;
  varying float vDepth;
  void main() {
    vFloor = position.xy;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const floorFragment = /* glsl */ `
  uniform float uScroll;
  uniform float uOpacity;
  varying vec2 vFloor;
  varying float vDepth;
  void main() {
    vec2 cell = vec2(vFloor.x, vFloor.y + uScroll) / 0.9;
    vec2 width = fwidth(cell);
    vec2 line = 1.0 - smoothstep(vec2(0.0), width * 1.4, abs(fract(cell - 0.5) - 0.5));
    // Lines closer together than a pixel would shimmer, so they fade out instead.
    line *= 1.0 - smoothstep(vec2(0.25), vec2(0.7), width);
    float fade = 1.0 - smoothstep(8.0, 34.0, vDepth);
    gl_FragColor = vec4(0.49, 0.30, 1.0, max(line.x, line.y) * fade * uOpacity);
  }
`;

const SPARKS_PER_LETTER = 26;

const sparkVertex = /* glsl */ `
  attribute vec3 velocity;
  attribute float birth;
  uniform float uTime;
  uniform float uScale;
  varying float vLife;
  void main() {
    float age = uTime - birth;
    vLife = age < 0.0 ? 0.0 : 1.0 - smoothstep(0.0, 0.9, age);
    vec3 p = position + velocity * (1.0 - exp(-3.0 * max(age, 0.0))) / 3.0;
    p.y -= 1.4 * max(age, 0.0) * max(age, 0.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = vLife * uScale / -mv.z;
  }
`;

const sparkFragment = /* glsl */ `
  varying float vLife;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vLife;
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(vec3(0.55, 0.36, 0.96), vec3(1.0), vLife * vLife), a);
  }
`;

function radialGlow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const g = canvas.getContext("2d")!;
  const gradient = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(139,92,246,1)");
  gradient.addColorStop(0.4, "rgba(112,60,235,0.38)");
  gradient.addColorStop(1, "rgba(80,30,200,0)");
  g.fillStyle = gradient;
  g.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface SceneProps {
  playing: boolean;
  audio: RefObject<IntroAudio | null>;
  onReady: () => void;
  onName: () => void;
  onExit: () => void;
}

function Stage({ playing, audio, onReady, onName, onExit }: SceneProps) {
  const { camera, gl, scene, size } = useThree();
  const layout = useMemo(() => getLayout(size.width / size.height), [size]);
  const photo = useTexture(PORTRAIT_PHOTO.url);

  const time = useRef(0);
  const shake = useRef(0);
  const world = useRef<THREE.Group>(null!);
  const text = useRef<THREE.Group>(null!);
  const portrait = useRef<THREE.Mesh>(null!);
  const halo = useRef<THREE.Mesh>(null!);
  const flash = useRef<THREE.Mesh>(null!);
  const letterRefs = useRef<(THREE.Mesh | null)[]>([]);

  const assets = useMemo(() => {
    const glyphs = buildGlyphs();
    const side = new THREE.MeshStandardMaterial({ color: "#a796ee", metalness: 1, roughness: 0.24 });
    const faces = LETTERS.map(
      () =>
        new THREE.ShaderMaterial({
          vertexShader: faceVertex,
          fragmentShader: faceFragment,
          uniforms: { uFlash: { value: 0 }, uSheen: { value: -20 } },
        }),
    );

    const rows = WORDS.map((word) => {
      const advances = [...word].map((char) => glyphs.get(char)!.advance);
      return { advances, width: advances.reduce((a, b) => a + b, 0) };
    });
    // Both words are set to the same width so they read as one block.
    const blockWidth = Math.max(...rows.map((row) => row.width));
    const slots = LETTERS.map(({ row, col }) => {
      const { advances, width } = rows[row];
      const extra = (blockWidth - width) / (advances.length - 1);
      const before = advances.slice(0, col).reduce((a, b) => a + b + extra, 0);
      return {
        x: before + advances[col] / 2 - blockWidth / 2,
        y: (row === 0 ? 1 : -1) * (CAP_HEIGHT + ROW_GAP) * 0.5,
        half: col < advances.length / 2 ? -1 : 1,
        // Distance from the block's centre to where this word breaks in two.
        breakAt:
          advances.slice(0, advances.length / 2).reduce((a, b) => a + b + extra, 0) - extra / 2 - blockWidth / 2,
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
    const sparkMaterial = new THREE.ShaderMaterial({
      vertexShader: sparkVertex,
      fragmentShader: sparkFragment,
      uniforms: { uTime: { value: -1 }, uScale: { value: 60 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const portraitMaterial = new THREE.ShaderMaterial({
      vertexShader: portraitVertex,
      fragmentShader: portraitFragment,
      uniforms: { uMap: { value: null }, uReveal: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });

    const floorMaterial = new THREE.ShaderMaterial({
      vertexShader: floorVertex,
      fragmentShader: floorFragment,
      uniforms: { uScroll: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });

    return { glyphs, side, faces, slots, sparks, sparkMaterial, portraitMaterial, floorMaterial, glow: radialGlow() };
  }, []);

  useEffect(() => {
    photo.colorSpace = THREE.SRGBColorSpace;
    photo.anisotropy = 4;
    photo.needsUpdate = true;
    assets.portraitMaterial.uniforms.uMap.value = photo;
  }, [photo, assets]);

  useEffect(
    () => () => {
      assets.glyphs.forEach(({ geometry }) => geometry.dispose());
      assets.faces.forEach((face) => face.dispose());
      assets.side.dispose();
      assets.sparks.dispose();
      assets.sparkMaterial.dispose();
      assets.portraitMaterial.dispose();
      assets.floorMaterial.dispose();
      assets.glow.dispose();
    },
    [assets],
  );

  // Compile every shader up front so the first letter does not stutter.
  useEffect(() => {
    gl.compile(scene, camera);
    onReady();
  }, [gl, scene, camera, onReady]);

  useFrame((state, delta) => {
    const previous = time.current;
    // A slow frame must not skip letters or their sounds.
    const step = Math.min(delta, 1 / 20);
    if (playing) time.current += step;
    const t = time.current;
    const crossed = (at: number) => previous < at && t >= at;

    const split = easeInOutCubic(progress(t, SPLIT.start, SPLIT.duration));
    text.current.position.y = layout.textY * split;

    LETTERS.forEach(({ impact, row }, i) => {
      const mesh = letterRefs.current[i];
      if (!mesh) return;
      const slot = assets.slots[i];
      const flight = progress(t, impact - FLIGHT, FLIGHT);
      const away = 1 - flight ** 2.2;
      const since = t - impact;
      const settle = since > 0 ? Math.exp(-9 * since) * Math.sin(since * 34) : 0;
      const spin = i % 2 ? 1 : -1;
      const x = slot.x + (layout.parts ? ((slot.half * layout.gap) / 2 - slot.breakAt) * split : 0);

      mesh.visible = flight > 0;
      mesh.position.set(
        x * (1 + away * 0.5),
        slot.y + away * (row === 0 ? 1.1 : -0.9),
        away * layout.distance * 0.92 - settle * 0.3,
      );
      mesh.rotation.set(away * 2.2 * spin + settle * 0.22, away * -3.4 * spin + settle * 0.12, away * 0.7 * spin);

      const { uFlash, uSheen } = assets.faces[i].uniforms;
      uFlash.value = since > 0 ? Math.exp(-7 * since) * 0.9 : 0;
      uSheen.value = -7 + progress(t, NAME_AT - 0.1, 1.3) * 15;

      if (crossed(impact)) {
        shake.current = 1;
        flash.current.position.set(slot.x, slot.y, -0.4);
        audio.current?.letter(i, THREE.MathUtils.clamp(slot.x / 4, -0.8, 0.8));
      }
    });

    assets.sparkMaterial.uniforms.uTime.value = playing ? t : -1;
    assets.sparkMaterial.uniforms.uScale.value = 0.075 * size.height * state.viewport.dpr;

    const rise = easeOutCubic(progress(t, PORTRAIT.start, PORTRAIT.duration * 0.75));
    const { uReveal, uOpacity } = assets.portraitMaterial.uniforms;
    uOpacity.value = progress(t, PORTRAIT.start, 0.3);
    uReveal.value = easeInOutCubic(progress(t, PORTRAIT.start + 0.25, PORTRAIT.duration - 0.25));
    portrait.current.visible = uOpacity.value > 0;
    portrait.current.position.y = layout.portraitY - (1 - rise) * 1.6;

    shake.current *= Math.exp(-11 * step);
    const beat = shake.current;
    (flash.current.material as THREE.MeshBasicMaterial).opacity = beat * 0.75;
    assets.floorMaterial.uniforms.uOpacity.value = 0.35 + beat * 0.45;
    assets.floorMaterial.uniforms.uScroll.value = t * 1.2;
    (halo.current.material as THREE.MeshBasicMaterial).opacity = rise * (0.55 + 0.08 * Math.sin(t * 2.4));

    if (crossed(PORTRAIT.start - 0.15)) audio.current?.whoosh();
    if (crossed(NAME_AT)) {
      shake.current = 0.9;
      audio.current?.finale();
      onName();
    }
    if (crossed(EXIT_AT)) onExit();

    // The whole stage leans gently toward the pointer.
    const ease = 1 - Math.exp(-4 * step);
    world.current.rotation.y += (state.pointer.x * 0.09 - world.current.rotation.y) * ease;
    world.current.rotation.x += (-state.pointer.y * 0.05 - world.current.rotation.x) * ease;

    const leave = progress(t, EXIT_AT, EXIT_FADE);
    const drift = progress(t, 0, EXIT_AT) * 0.04;
    camera.position.set(
      Math.sin(t * 91) * beat * 0.045,
      Math.cos(t * 77) * beat * 0.045,
      layout.distance * (1.03 - drift - 0.45 * leave ** 2),
    );
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#0a0618"]} />
        <Lightformer position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[12, 4, 1]} intensity={3} color="#ffffff" />
        <Lightformer position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} intensity={2.5} color="#8b5cf6" />
        <Lightformer position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} intensity={2} color="#c4b5fd" />
        <Lightformer position={[0, -4, 3]} rotation-x={-Math.PI / 2} scale={[12, 2, 1]} intensity={1.5} color="#6d28d9" />
      </Environment>

      <Stars radius={40} depth={30} count={1200} factor={2.5} saturation={0} fade speed={0.6} />
      <mesh material={assets.floorMaterial} position-y={FLOOR_Y} rotation-x={-Math.PI / 2} renderOrder={-1}>
        <planeGeometry args={[90, 90]} />
      </mesh>

      <group ref={world}>
        <mesh ref={halo} position={[0, layout.haloY, -0.9]}>
          <planeGeometry args={[layout.haloSize * 1.25, layout.haloSize]} />
          <meshBasicMaterial map={assets.glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <group ref={text}>
          <mesh ref={flash}>
            <planeGeometry args={[3.4, 3.4]} />
            <meshBasicMaterial map={assets.glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
          {LETTERS.map(({ char }, i) => (
            <mesh
              key={i}
              ref={(mesh) => {
                letterRefs.current[i] = mesh;
              }}
              geometry={assets.glyphs.get(char)!.geometry}
              material={[assets.faces[i], assets.side]}
              visible={false}
            />
          ))}
          <points geometry={assets.sparks} material={assets.sparkMaterial} frustumCulled={false} />
        </group>

        <mesh ref={portrait} position={[0, layout.portraitY, 0.45]} material={assets.portraitMaterial} visible={false} renderOrder={2}>
          <planeGeometry args={[layout.portraitWidth, layout.portraitHeight]} />
        </mesh>
      </group>
    </>
  );
}

export default function IntroScene(props: SceneProps) {
  return (
    <Canvas flat dpr={[1, 2]} camera={{ fov: FOV, position: [0, 0, 9], near: 0.1, far: 120 }}>
      <Stage {...props} />
    </Canvas>
  );
}
