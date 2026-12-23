import * as THREE from "three";
import { CAP_HEIGHT } from "./glyphs";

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

export const createSideMaterial = () =>
  new THREE.MeshStandardMaterial({ color: "#a796ee", metalness: 1, roughness: 0.24 });

/** The chrome front of one letter. Each letter needs its own, because each flashes on its own. */
export const createFaceMaterial = () =>
  new THREE.ShaderMaterial({
    vertexShader: faceVertex,
    fragmentShader: faceFragment,
    uniforms: { uFlash: { value: 0 }, uSheen: { value: -20 } },
  });

export const createPortraitMaterial = () =>
  new THREE.ShaderMaterial({
    vertexShader: portraitVertex,
    fragmentShader: portraitFragment,
    uniforms: { uMap: { value: null }, uReveal: { value: 0 }, uOpacity: { value: 0 } },
    transparent: true,
    depthWrite: false,
  });

export const createFloorMaterial = () =>
  new THREE.ShaderMaterial({
    vertexShader: floorVertex,
    fragmentShader: floorFragment,
    uniforms: { uScroll: { value: 0 }, uOpacity: { value: 0 } },
    transparent: true,
    depthWrite: false,
  });

export const createSparkMaterial = () =>
  new THREE.ShaderMaterial({
    vertexShader: sparkVertex,
    fragmentShader: sparkFragment,
    uniforms: { uTime: { value: -1 }, uScale: { value: 60 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

const STAR_DEPTH = 60;

// Each star is a two-point line. At speed the far end trails behind, so stars stretch into streaks.
const starVertex = /* glsl */ `
  attribute float tail;
  uniform float uTravel;
  uniform float uStretch;
  varying float vFade;
  void main() {
    vec3 p = position;
    p.z = mod(p.z + uTravel, ${STAR_DEPTH.toFixed(1)}) - ${(STAR_DEPTH - 8).toFixed(1)};
    vFade = smoothstep(-${(STAR_DEPTH - 8).toFixed(1)}, -30.0, p.z) * (1.0 - tail * 0.85);
    p.z -= tail * uStretch;
    p.y += tail * 0.035;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const starFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vFade;
  void main() {
    gl_FragColor = vec4(0.82, 0.78, 1.0, vFade * uOpacity);
  }
`;

export function createStars(count: number) {
  const position = new Float32Array(count * 6);
  const tail = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    // Kept away from the middle so nothing flies straight through the camera.
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.5 + Math.random() * 22;
    const star = [Math.cos(angle) * radius, Math.sin(angle) * radius, Math.random() * STAR_DEPTH];
    position.set([...star, ...star], i * 6);
    tail[i * 2 + 1] = 1;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("tail", new THREE.BufferAttribute(tail, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: starVertex,
    fragmentShader: starFragment,
    uniforms: { uTravel: { value: 0 }, uStretch: { value: 0 }, uOpacity: { value: 0.9 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return { geometry, material };
}

export function radialGlow() {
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
