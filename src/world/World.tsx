import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { siteAudio } from "../lib/siteAudio";
import type { PageId } from "../lib/router";
import HomeSet from "./HomeSet";
import PageTitle from "./PageTitle";
import { buildGlyphs } from "./glyphs";
import { FOV, getLayout } from "./layout";
import { createFloorMaterial, createSideMaterial, createStars, radialGlow } from "./materials";
import { HOME_AT, INTRO_END, TURN, TURN_HOME, progress } from "./timeline";

const FLOOR_Y = -2.3;

export interface Turn {
  from: PageId;
  to: PageId;
  /** 1 when moving forward through the pages, -1 when going back. */
  direction: number;
  title: string;
}

/** Shared by everything in the scene and advanced once per frame. */
export interface WorldClock {
  elapsed: number;
  introTime: number;
  /** Seconds since the current page change began. */
  turnTime: number;
  /** How present the home scene is: 0 gone, 1 in place. */
  home: number;
  /** Jumps to 1 on an impact and dies away; shakes the camera and lights the floor. */
  beat: number;
}

export interface WorldProps {
  /** The intro is running. When false the home scene is simply complete. */
  introPlaying: boolean;
  introDone: boolean;
  page: PageId;
  turn: Turn | null;
  onReady: () => void;
  onIntroDone: () => void;
  onSwap: () => void;
  onTurnDone: () => void;
}

function Stage({ introPlaying, introDone, page, turn, onReady, onIntroDone, onSwap, onTurnDone }: WorldProps) {
  const { camera, gl, scene, size } = useThree();
  const layout = useMemo(() => getLayout(size.width, size.height), [size.width, size.height]);
  const clock = useRef<WorldClock>({
    elapsed: 0,
    introTime: introDone ? INTRO_END : 0,
    turnTime: 0,
    home: page === "home" ? 1 : 0,
    beat: 0,
  });
  const travel = useRef(0);
  const activeTurn = useRef<Turn | null>(null);
  const world = useRef<THREE.Group>(null!);

  const assets = useMemo(
    () => ({
      glyphs: buildGlyphs(),
      side: createSideMaterial(),
      floor: createFloorMaterial(),
      stars: createStars(700),
      glow: radialGlow(),
    }),
    [],
  );

  useEffect(
    () => () => {
      assets.glyphs.forEach(({ geometry }) => geometry.dispose());
      assets.side.dispose();
      assets.floor.dispose();
      assets.stars.geometry.dispose();
      assets.stars.material.dispose();
      assets.glow.dispose();
    },
    [assets],
  );

  // Compile every shader up front so the first letter does not stutter.
  useEffect(() => {
    gl.compile(scene, camera);
    onReady();
  }, [gl, scene, camera, onReady]);

  // Priority -1: the clock moves before the sets read it. It does not take over rendering.
  useFrame((state, delta) => {
    const now = clock.current;
    // A slow frame must not skip letters or their sounds.
    const step = Math.min(delta, 1 / 20);
    now.elapsed += step;

    if (introDone && now.introTime < HOME_AT) {
      // Skipped: the finished scene flies together instead of popping in.
      now.introTime = INTRO_END;
      now.home = 0;
    } else if (introPlaying || introDone) {
      const before = now.introTime;
      now.introTime = Math.min(INTRO_END, before + step);
      if (before < HOME_AT && now.introTime >= HOME_AT) onIntroDone();
    }

    let rush = 0;
    if (turn) {
      if (activeTurn.current !== turn) {
        activeTurn.current = turn;
        now.turnTime = 0;
        siteAudio.warp(turn.direction);
      }
      const before = now.turnTime;
      now.turnTime = before + step;
      const t = now.turnTime;
      const { swap, end } = turn.to === "home" ? TURN_HOME : TURN;
      rush = Math.sin(progress(t, 0, end) * Math.PI) ** 2 * turn.direction;
      if (turn.to === "home") now.home = progress(t, TURN_HOME.return, TURN_HOME.returnDuration);
      else if (turn.from === "home") now.home = 1 - progress(t, 0, TURN.leave);
      if (before < TURN.burst && t >= TURN.burst && turn.to !== "home") {
        now.beat = 1;
        siteAudio.arrive();
      }
      if (before < swap && t >= swap) onSwap();
      if (before < end && t >= end) onTurnDone();
    } else {
      activeTurn.current = null;
      const target = page === "home" ? 1 : 0;
      now.home = target ? Math.min(1, now.home + step / 0.9) : 0;
    }

    now.beat *= Math.exp(-11 * step);
    travel.current += step * (0.5 + rush * 34);

    const { floor, stars } = assets;
    // Behind text the floor stays faint.
    const quiet = 0.14 + 0.21 * now.home;
    floor.uniforms.uOpacity.value = quiet + now.beat * 0.45 + Math.abs(rush) * 0.35;
    floor.uniforms.uScroll.value = travel.current;
    stars.material.uniforms.uTravel.value = travel.current;
    stars.material.uniforms.uStretch.value = 0.02 + Math.abs(rush) * 6;

    // The whole stage leans gently toward the pointer.
    const ease = 1 - Math.exp(-4 * step);
    world.current.rotation.y += (state.pointer.x * 0.09 - world.current.rotation.y) * ease;
    world.current.rotation.x += (-state.pointer.y * 0.05 - world.current.rotation.x) * ease;

    const t = now.elapsed;
    camera.position.set(
      Math.sin(t * 91) * now.beat * 0.045,
      Math.cos(t * 77) * now.beat * 0.045,
      layout.distance * (1.03 - progress(now.introTime, 0, HOME_AT) * 0.03),
    );
    camera.rotation.z = rush * 0.12;
  }, -1);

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

      <lineSegments geometry={assets.stars.geometry} material={assets.stars.material} frustumCulled={false} renderOrder={-2} />
      <mesh material={assets.floor} position-y={FLOOR_Y} rotation-x={-Math.PI / 2} renderOrder={-1}>
        <planeGeometry args={[90, 90]} />
      </mesh>

      <group ref={world}>
        <HomeSet clock={clock} layout={layout} glyphs={assets.glyphs} side={assets.side} glow={assets.glow} />
        {turn && turn.to !== "home" && (
          <PageTitle
            key={turn.title}
            word={turn.title}
            direction={turn.direction}
            clock={clock}
            layout={layout}
            glyphs={assets.glyphs}
            side={assets.side}
          />
        )}
      </group>
    </>
  );
}

/** The one 3D scene behind every page. */
export default function World(props: WorldProps) {
  return (
    <div className="fixed inset-x-0 top-0 h-lvh z-0" aria-hidden="true">
      <Canvas
        flat
        dpr={[1, 1.75]}
        camera={{ fov: FOV, position: [0, 0, 9], near: 0.1, far: 120 }}
        eventSource={document.documentElement}
        eventPrefix="client"
      >
        <Suspense fallback={null}>
          <Stage {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}
