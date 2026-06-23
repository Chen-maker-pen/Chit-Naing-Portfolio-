// Premium 3D Animated Cyber Assistant - Recreated to match reference image
// Features: Rounded glossy CRT/OLED screen face, big glowing crescent eyes, curved antennas, neon ear nodes, and responsive physics.
import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Box, Sphere, Cylinder } from "@react-three/drei";
import * as THREE from "three";

type AssistantState = 
  | "idle" 
  | "listening" 
  | "thinking" 
  | "speaking" 
  | "excited" 
  | "happy" 
  | "surprised" 
  | "greeting";

interface Assistant3DProps {
  state: AssistantState;
  isHovered?: boolean;
}

const CyberAssistant = ({ state, isHovered = false }: Assistant3DProps) => {
  const headRef = useRef<THREE.Group>(null!);
  const neckRef = useRef<THREE.Group>(null!);
  const haloRef = useRef<THREE.Group>(null!);
  const innerHaloRef = useRef<THREE.Mesh>(null!);
  const outerGyroRef = useRef<THREE.Mesh>(null!);
  const mouthRef = useRef<THREE.Group>(null!);

  // Eye group trackers for 3D parallax tracking
  const leftEyeGroupRef = useRef<THREE.Group>(null!);
  const rightEyeGroupRef = useRef<THREE.Group>(null!);

  // State for mouse target tracking
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const mouseActive = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseActive.current = true;
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    const handleMouseLeave = () => {
      mouseActive.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // For natural blinking timers
  const [nextBlinkTime, setNextBlinkTime] = useState(2.2);
  const blinkDuration = 0.12;
  const [isBlinking, setIsBlinking] = useState(false);
  const blinkTimer = useRef(0);

  // Smooth lerped eye targets for premium gaze tracking
  const pupilOffset = useRef({ x: 0, y: 0 });

  // Spring mass damper system parameters for curved flexible antennas
  const leftAntennaPhysics = useRef({ rx: 0, rz: 0, vx: 0, vz: 0 });
  const rightAntennaPhysics = useRef({ rx: 0, rz: 0, vx: 0, vz: 0 });

  // Head motion tracking for dynamic secondary inertia sways
  const prevHeadRot = useRef({ x: 0, y: 0 });

  // Antennas bounce during conversations or state shifts
  const prevStateRef = useRef(state);
  useEffect(() => {
    if (state !== prevStateRef.current) {
      const bStrength = 10.0;
      leftAntennaPhysics.current.vx += (Math.random() - 0.5) * bStrength;
      leftAntennaPhysics.current.vz += (Math.random() - 0.5) * bStrength;
      rightAntennaPhysics.current.vx += (Math.random() - 0.5) * bStrength;
      rightAntennaPhysics.current.vz += (Math.random() - 0.5) * bStrength;
      prevStateRef.current = state;
    }
  }, [state]);

  // Orbiting digital status particles
  const particleRefs = useRef<THREE.Mesh[]>([]);
  const particleParams = useMemo(() => {
    return Array.from({ length: 10 }).map((_, i) => ({
      radius: 1.1 + Math.random() * 0.4,
      speed: 1.2 + Math.random() * 1.5,
      phase: i * (Math.PI / 5),
      heightOffset: -0.2 + Math.random() * 0.6,
      size: 0.015 + Math.random() * 0.015
    }));
  }, []);

  // Premium Custom Materials redesigned for an ultra-modern Stealth-Titanium & Solar-Gold aesthetic
  // Sleek Dark Space-Titanium / Carbon for the head casing
  const ceramicMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#181920", // Deep graphite space metal
    roughness: 0.18,
    metalness: 0.92,
  }), []);

  // Sleek Obsidian Black Glass Face Visor
  const visorsMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#030306", // Dark deep cosmic void black
    roughness: 0.04,
    metalness: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
  }), []);

  // Polished 24K Solar Gold for ear nodes, antenna joints and accent braces
  const chromeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#f5a623", // Luxury polished gold
    roughness: 0.05,
    metalness: 0.98,
  }), []);

  // Solid carbon black sockets with subtle pattern roughness
  const matteBlackMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0d0e12", // Clean dark matte carbon
    roughness: 0.75,
    metalness: 0.4,
  }), []);

  // Vibrant Neon Purple glowing elements (Signature Primary Theme Accent)
  const neonPinkMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#a855f7", // Electric magenta-purple brand color
    emissive: "#8b5cf6", // Deep neon purple emission
    emissiveIntensity: 4.5,
    roughness: 0.1,
    metalness: 0.1,
  }), []);

  // High-Frequency Laser Cyan neon for listening / secondary active states
  const neonCyanMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#00F0FF", // Bright cyber cyan
    emissive: "#00F0FF", // Radiant emissive cyan
    emissiveIntensity: 4.2,
    roughness: 0.1,
    metalness: 0.1,
  }), []);

  // Pure white glare material inside eyes
  const eyeHighlightMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#ffffff",
    emissiveIntensity: 2.0,
  }), []);

  useFrame((clockState) => {
    const t = clockState.clock.getElapsedTime();
    const dt = Math.min(0.03, clockState.clock.getDelta());

    // 1. Natural Blinking
    blinkTimer.current += dt;
    if (!isBlinking && blinkTimer.current >= nextBlinkTime) {
      setIsBlinking(true);
      blinkTimer.current = 0;
    } else if (isBlinking && blinkTimer.current >= blinkDuration) {
      setIsBlinking(false);
      blinkTimer.current = 0;
      setNextBlinkTime(2.0 + Math.random() * 4.5);
    }

    // 2. Responsive Gaze Tracking Math
    let tarGazeX = 0;
    let tarGazeY = 0;

    if (mouseActive.current) {
      // Direct track mouse coordinates
      tarGazeX = mouse.x * 0.18;
      tarGazeY = mouse.y * 0.15;

      if (state === "thinking") {
        tarGazeX += Math.sin(t * 1.8) * 0.04;
        tarGazeY += Math.cos(t * 1.8) * 0.03;
      }
    } else {
      // Idle organic drifts
      tarGazeX = Math.sin(t * 0.5) * 0.05;
      tarGazeY = Math.cos(t * 0.3) * 0.03;
    }

    pupilOffset.current.x = THREE.MathUtils.lerp(pupilOffset.current.x, tarGazeX, 0.15);
    pupilOffset.current.y = THREE.MathUtils.lerp(pupilOffset.current.y, tarGazeY, 0.15);

    // Position and squint the digital display eyes inside the helmet monitor
    let scaleY = 1.0;
    let scaleX = 1.0;

    if (isBlinking) {
      scaleY = 0.05;
    } else {
      switch (state) {
        case "happy":
          scaleY = 0.5;
          scaleX = 1.25;
          break;
        case "surprised":
          scaleY = 1.35;
          scaleX = 1.25;
          break;
        case "listening":
          scaleY = 0.85;
          scaleX = 0.95;
          break;
        case "thinking":
          scaleY = 0.9;
          break;
        case "excited":
          scaleY = 1.15;
          scaleX = 1.15;
          break;
        default:
          scaleY = 1.0;
          break;
      }
    }

    if (leftEyeGroupRef.current) {
      leftEyeGroupRef.current.position.x = -0.32 + pupilOffset.current.x;
      leftEyeGroupRef.current.position.y = 0.14 + pupilOffset.current.y;
      leftEyeGroupRef.current.scale.y = THREE.MathUtils.lerp(leftEyeGroupRef.current.scale.y, scaleY, 0.22);
      leftEyeGroupRef.current.scale.x = THREE.MathUtils.lerp(leftEyeGroupRef.current.scale.x, scaleX, 0.22);
    }
    if (rightEyeGroupRef.current) {
      rightEyeGroupRef.current.position.x = 0.32 + pupilOffset.current.x;
      rightEyeGroupRef.current.position.y = 0.14 + pupilOffset.current.y;
      rightEyeGroupRef.current.scale.y = THREE.MathUtils.lerp(rightEyeGroupRef.current.scale.y, scaleY, 0.22);
      rightEyeGroupRef.current.scale.x = THREE.MathUtils.lerp(rightEyeGroupRef.current.scale.x, scaleX, 0.22);
    }

    // 3. Floating Animation & Head Rotations
    let floatAmp = 0.08;
    let floatFreq = 1.4;
    let glowBase = 3.5;
    let glowPulseSpeed = 3.0;

    let tarRotX = 0;
    let tarRotY = 0;
    let tarRotZ = 0;

    // Follow cursor angles within cozy physical boundaries
    const maxYaw = 0.35;
    const maxPitch = 0.25;
    const trackingYaw = mouseActive.current ? mouse.x * maxYaw : 0;
    const trackingPitch = mouseActive.current ? mouse.y * maxPitch : 0;

    switch (state) {
      case "listening":
        tarRotY = trackingYaw;
        tarRotX = trackingPitch + 0.05; // Nod forward to hear better
        tarRotZ = trackingYaw * -0.15;
        glowBase = 4.8;
        glowPulseSpeed = 7.0;
        floatAmp = 0.04;
        floatFreq = 2.4;
        break;
      case "thinking":
        tarRotY = Math.sin(t * 0.7) * 0.15;
        tarRotX = Math.cos(t * 0.5) * 0.08 + 0.06;
        glowBase = 2.5;
        glowPulseSpeed = 14.0;
        floatAmp = 0.03;
        floatFreq = 3.0;
        break;
      case "speaking":
        const nodVal = Math.abs(Math.sin(t * 11.0)) * 0.05;
        tarRotY = trackingYaw + Math.sin(t * 2.0) * 0.03;
        tarRotX = trackingPitch - nodVal;
        tarRotZ = Math.cos(t * 2.0) * 0.03;
        glowBase = 4.5;
        glowPulseSpeed = 6.0;
        floatAmp = 0.1;
        floatFreq = 1.8;
        break;
      case "excited":
        tarRotY = trackingYaw + Math.sin(t * 5.0) * 0.08;
        tarRotX = Math.abs(Math.sin(t * 15.0)) * 0.15 - 0.05;
        tarRotZ = Math.sin(t * 8.0) * 0.06;
        glowBase = 5.5;
        glowPulseSpeed = 20.0;
        floatAmp = 0.16;
        floatFreq = 4.0;
        break;
      case "happy":
        tarRotY = trackingYaw;
        tarRotX = trackingPitch - 0.03;
        tarRotZ = Math.sin(t * 3.0) * 0.04;
        glowBase = 4.0;
        glowPulseSpeed = 4.0;
        floatAmp = 0.08;
        floatFreq = 1.6;
        break;
      case "surprised":
        tarRotX = 0.15;
        tarRotY = trackingYaw * 0.5;
        glowBase = 5.0;
        glowPulseSpeed = 16.0;
        floatAmp = 0.12;
        floatFreq = 4.5;
        break;
      case "idle":
      default:
        tarRotY = trackingYaw;
        tarRotX = trackingPitch;
        glowBase = 3.0;
        glowPulseSpeed = 1.8;
        break;
    }

    const currentFloat = Math.sin(t * floatFreq) * floatAmp;
    headRef.current.position.y = THREE.MathUtils.lerp(headRef.current.position.y, currentFloat, 0.1);
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, tarRotY, 0.1);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, tarRotX, 0.1);
    headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, tarRotZ, 0.1);

    if (neckRef.current) {
      neckRef.current.rotation.y = headRef.current.rotation.y * 0.45;
      neckRef.current.rotation.x = headRef.current.rotation.x * 0.35;
    }

    // Interactive Emissive Intensity multiplier
    let currentIntensity = glowBase + Math.sin(t * glowPulseSpeed) * 0.6;
    if (isHovered) {
      currentIntensity *= 1.8; // Boost shine significantly on hover
    }
    neonPinkMaterial.emissiveIntensity = currentIntensity;
    neonCyanMaterial.emissiveIntensity = currentIntensity * 0.9;

    // 4. Antenna sway physics (Two Curved poles matching reference)
    const headRotDeltaY = headRef.current.rotation.y - prevHeadRot.current.y;
    const headRotDeltaX = headRef.current.rotation.x - prevHeadRot.current.x;

    prevHeadRot.current.y = headRef.current.rotation.y;
    prevHeadRot.current.x = headRef.current.rotation.x;

    const stiffness = 75.0;
    const damping = 3.2;

    let antPullX = 0;
    let antPullZ = 0;
    if (mouseActive.current) {
      antPullX = mouse.y * 0.15;
      antPullZ = -mouse.x * 0.15;
    }

    let leftAntTargetX = 0;
    let leftAntTargetZ = 0;
    let rightAntTargetX = 0;
    let rightAntTargetZ = 0;

    // Build target sway vectors based on emotional configurations
    if (state === "excited") {
      leftAntTargetX = Math.sin(t * 22.0) * 0.25 + antPullX;
      leftAntTargetZ = Math.cos(t * 20.0) * 0.2 + antPullZ;
      rightAntTargetX = Math.cos(t * 22.0) * 0.25 + antPullX;
      rightAntTargetZ = Math.sin(t * 20.0) * 0.2 + antPullZ;
    } else if (state === "happy") {
      leftAntTargetZ = Math.sin(t * 12.0) * 0.22 + 0.1 + antPullZ;
      rightAntTargetZ = Math.cos(t * 12.0) * 0.22 - 0.1 + antPullZ;
      leftAntTargetX = antPullX;
      rightAntTargetX = antPullX;
    } else {
      leftAntTargetX = Math.sin(t * 1.5) * 0.05 + antPullX;
      leftAntTargetZ = Math.cos(t * 1.3) * 0.04 + antPullZ;
      rightAntTargetX = Math.cos(t * 1.5) * 0.05 + antPullX;
      rightAntTargetZ = Math.sin(t * 1.3) * 0.04 + antPullZ;
    }

    // Apply head inertia to sway
    leftAntennaPhysics.current.vx -= headRotDeltaY * 1.2;
    leftAntennaPhysics.current.vz -= headRotDeltaX * 1.2;
    rightAntennaPhysics.current.vx -= headRotDeltaY * 1.2;
    rightAntennaPhysics.current.vz -= headRotDeltaX * 1.2;

    // Left solver
    const leftAccX = -stiffness * (leftAntennaPhysics.current.rx - leftAntTargetX) - damping * leftAntennaPhysics.current.vx;
    const leftAccZ = -stiffness * (leftAntennaPhysics.current.rz - leftAntTargetZ) - damping * leftAntennaPhysics.current.vz;
    leftAntennaPhysics.current.vx += leftAccX * dt;
    leftAntennaPhysics.current.vz += leftAccZ * dt;
    leftAntennaPhysics.current.rx += leftAntennaPhysics.current.vx * dt;
    leftAntennaPhysics.current.rz += leftAntennaPhysics.current.vz * dt;

    // Right solver
    const rightAccX = -stiffness * (rightAntennaPhysics.current.rx - rightAntTargetX) - damping * rightAntennaPhysics.current.vx;
    const rightAccZ = -stiffness * (rightAntennaPhysics.current.rz - rightAntTargetZ) - damping * rightAntennaPhysics.current.vz;
    rightAntennaPhysics.current.vx += rightAccX * dt;
    rightAntennaPhysics.current.vz += rightAccZ * dt;
    rightAntennaPhysics.current.rx += rightAntennaPhysics.current.vx * dt;
    rightAntennaPhysics.current.rz += rightAntennaPhysics.current.vz * dt;

    // Distribute angles back to segmented antenna hairs so they curve organically!
    const lBase = headRef.current.getObjectByName("leftAntennaBase");
    const lMid = headRef.current.getObjectByName("leftAntennaMid");
    const lTop = headRef.current.getObjectByName("leftAntennaTop");

    if (lBase && lMid && lTop) {
      // Create outward pre-bending angles + apply swaying physics sways
      lBase.rotation.x = leftAntennaPhysics.current.rx * 0.4;
      lBase.rotation.z = leftAntennaPhysics.current.rz * 0.4 - 0.25; // Base angle curves leftwards
      lMid.rotation.x = leftAntennaPhysics.current.rx * 0.35;
      lMid.rotation.z = leftAntennaPhysics.current.rz * 0.35 - 0.15; // Mid curves morewards
      lTop.rotation.x = leftAntennaPhysics.current.rx * 0.25;
      lTop.rotation.z = leftAntennaPhysics.current.rz * 0.25 - 0.08;
    }

    const rBase = headRef.current.getObjectByName("rightAntennaBase");
    const rMid = headRef.current.getObjectByName("rightAntennaMid");
    const rTop = headRef.current.getObjectByName("rightAntennaTop");

    if (rBase && rMid && rTop) {
      rBase.rotation.x = rightAntennaPhysics.current.rx * 0.4;
      rBase.rotation.z = rightAntennaPhysics.current.rz * 0.4 + 0.25; // Base curves rightwards
      rMid.rotation.x = rightAntennaPhysics.current.rx * 0.35;
      rMid.rotation.z = rightAntennaPhysics.current.rz * 0.35 + 0.15;
      rTop.rotation.x = rightAntennaPhysics.current.rx * 0.25;
      rTop.rotation.z = rightAntennaPhysics.current.rz * 0.25 + 0.08;
    }

    // 5. Mouth Shape Display Animations
    if (mouthRef.current) {
      if (state === "speaking") {
        const mouthStretch = 1.3 + Math.sin(t * 8.0) * 0.3;
        const mouthH = 0.15 + Math.abs(Math.cos(t * 14.0)) * 0.45;
        mouthRef.current.scale.set(mouthStretch, mouthH, 1);
      } else if (state === "happy" || state === "greeting") {
        mouthRef.current.scale.set(1.4, 0.4, 1); // Cute smile
      } else if (state === "surprised") {
        mouthRef.current.scale.set(0.65, 1.4, 1); // Shocked circle
      } else {
        mouthRef.current.scale.set(1.0, 0.25, 1); // Simple neutral curve
      }
    }

    // 6. Halo Cyber rings & Status Particles
    if (haloRef.current) {
      haloRef.current.rotation.y += 0.008;
      haloRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
    if (innerHaloRef.current) {
      innerHaloRef.current.rotation.z -= 0.016;
    }
    if (outerGyroRef.current) {
      outerGyroRef.current.rotation.y += 0.003;
      outerGyroRef.current.rotation.x += 0.02 * dt;
    }

    // Orbit particles around head base
    particleRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const config = particleParams[index];
      const speedX = (state === "thinking" || state === "excited") ? 2.5 : 1.0;
      const theta = t * config.speed * speedX + config.phase;

      mesh.position.x = Math.sin(theta) * config.radius;
      mesh.position.z = Math.cos(theta) * config.radius;
      mesh.position.y = config.heightOffset + Math.sin(t * 1.2 + index) * 0.08 + currentFloat;

      let pScale = 1.0;
      if (state === "thinking" || state === "excited") {
        pScale = 1.5 + Math.sin(t * 10.0 + index) * 0.5;
      } else {
        pScale = 0.7 + Math.sin(t * 1.5 + index) * 0.3;
      }
      mesh.scale.set(pScale, pScale, pScale);
    });
  });

  return (
    <group>
      {/* Studio stage lighting environment mapping for maximum 3D ceramic highlight sheen */}
      <directionalLight position={[2, 3.5, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-2.5, 1.5, 3]} intensity={1.5} color="#00F0FF" />
      <directionalLight position={[0.5, -3, 2]} intensity={0.65} color="#ffffff" />

      {/* Cyber highlight side spotlights to sculpt depth */}
      <spotLight position={[3.5, 2, 3]} intensity={3.5} angle={0.8} penumbra={0.6} color="#8b5cf6" />
      <spotLight position={[-3.5, 2, 3]} intensity={2.8} angle={0.8} penumbra={0.6} color="#00F0FF" />

      {/* Extreme Neon Pink Rim Border Light (backlit effect to create awesome depth in dark backgrounds) */}
      <directionalLight position={[0, 1.8, -4.5]} intensity={3.5} color="#8b5cf6" />
      <directionalLight position={[0, -2, -2.5]} intensity={0.8} color="#00F0FF" />

      {/* Halo particles */}
      <group>
        {particleParams.map((p, i) => (
          <Sphere 
            key={i} 
            ref={(el) => { if (el) particleRefs.current[i] = el; }} 
            args={[p.size, 8, 8]}
          >
            <meshStandardMaterial 
              color={state === "listening" ? "#00F0FF" : "#8b5cf6"} 
              emissive={state === "listening" ? "#00F0FF" : "#8b5cf6"} 
              emissiveIntensity={3.5} 
            />
          </Sphere>
        ))}
      </group>

      {/* Character Core Group (Head and connected components) */}
      <group ref={headRef}>
        
        {/* Core head base mass (White Glossy Porcelain sphere) */}
        <Sphere args={[0.92, 32, 32]} scale={[1.15, 1.05, 1.0]} material={ceramicMaterial} />

        {/* Visor Frame border casing (A darker border/recess surrounding the front glass visor) */}
        <Sphere args={[0.88, 32, 32]} scale={[1.09, 0.94, 0.95]} position={[0, 0.02, 0.08]} material={matteBlackMaterial} />

        {/* Glossy Obsidian Curved face glass visor (CRT Monitor shape mimicking reference image) */}
        <Sphere args={[0.83, 32, 32]} scale={[1.12, 0.92, 0.88]} position={[0, 0.02, 0.12]} material={visorsMaterial} />

        {/* ====================================================================
            CYBER PARALLAX DISPLAY EYES inside OLED black glass screen
            ==================================================================== */}
        {/* Left display screen eye (Crescent composition) */}
        <group ref={leftEyeGroupRef} position={[-0.32, 0.14, 0.85]}>
          {/* Futuristic camera target ring */}
          <Torus args={[0.28, 0.006, 8, 32]} position={[0, 0, -0.01]} rotation={[0, 0.18, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />

          {/* Eye Outer Glowing Pink curved base boundary circle */}
          <Sphere args={[0.22, 32, 32]} scale={[1.0, 1.0, 0.05]} position={[0, 0, 0]} rotation={[0, 0.18, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
          
          {/* Parallax display crescent inner cover mask */}
          <Sphere args={[0.185, 24, 24]} scale={[1.0, 1.0, 0.06]} position={[0.02, 0.04, 0.01]} rotation={[0, 0.18, 0]} material={matteBlackMaterial} />

          {/* Adorable shiny reflection dot inside eye */}
          <Sphere args={[0.045, 12, 12]} scale={[1.5, 1.5, 0.5]} position={[-0.06, 0.04, 0.022]} material={eyeHighlightMaterial} />
        </group>

        {/* Right display screen eye (Crescent composition) */}
        <group ref={rightEyeGroupRef} position={[0.32, 0.14, 0.85]}>
          {/* Futuristic camera target ring */}
          <Torus args={[0.28, 0.006, 8, 32]} position={[0, 0, -0.01]} rotation={[0, -0.18, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />

          {/* Eye Outer Glowing Pink base circular shape */}
          <Sphere args={[0.22, 32, 32]} scale={[1.0, 1.0, 0.05]} position={[0, 0, 0]} rotation={[0, -0.18, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
          
          {/* Screen crescent inner cover cutout */}
          <Sphere args={[0.185, 24, 24]} scale={[1.0, 1.0, 0.06]} position={[-0.02, 0.04, 0.01]} rotation={[0, -0.18, 0]} material={matteBlackMaterial} />

          {/* Adorable glint glare dot inside eye */}
          <Sphere args={[0.045, 12, 12]} scale={[1.5, 1.5, 0.5]} position={[0.06, 0.04, 0.022]} material={eyeHighlightMaterial} />
        </group>

        {/* Interactive glowing cyber digital smile display (curved Torus segment!) */}
        <group ref={mouthRef} position={[0, -0.24, 0.9]}>
          {state === "surprised" ? (
            // A glowing circular mouth for sound / shock
            <Torus args={[0.08, 0.016, 8, 20]} rotation={[0, 0, 0]} material={neonPinkMaterial} />
          ) : (
            // Cute semicircle glowing smile
            <Torus args={[0.11, 0.015, 8, 30, Math.PI]} rotation={[0, 0, Math.PI]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
          )}
        </group>

        {/* ====================================================================
            CYBER EAR POD ADAPTERS with pink glowing ring outlines
            ==================================================================== */}
        {/* Left Ear complex chrome node */}
        <group position={[-1.12, 0, 0.05]} rotation={[0, -Math.PI / 2, 0]}>
          {/* White outer shell backing caps */}
          <Cylinder args={[0.22, 0.22, 0.12, 24]} rotation={[Math.PI / 2, 0, 0]} material={ceramicMaterial} />
          {/* Gleaming chrome inner ear button */}
          <Cylinder args={[0.16, 0.16, 0.18, 20]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.01]} material={chromeMaterial} />
          {/* Glorious pink neon glowing light ring encapsulating ear node */}
          <Torus args={[0.17, 0.018, 8, 32]} position={[0, 0.02, 0.085]} rotation={[0, 0, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
        </group>

        {/* Right Ear complex chrome node */}
        <group position={[1.12, 0, 0.05]} rotation={[0, Math.PI / 2, 0]}>
          {/* White outer shell caps */}
          <Cylinder args={[0.22, 0.22, 0.12, 24]} rotation={[Math.PI / 2, 0, 0]} material={ceramicMaterial} />
          {/* Metallic chrome core */}
          <Cylinder args={[0.16, 0.16, 0.18, 20]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.01]} material={chromeMaterial} />
          {/* Glowing pink neon ring */}
          <Torus args={[0.17, 0.018, 8, 32]} position={[0, 0.02, 0.085]} rotation={[0, 0, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
        </group>

        {/* ====================================================================
            CURVED FLEXIBLE PHYSICS ANTENNA HAIRS
            ==================================================================== */}
        {/* Left Antenna chain (curves outwards on top of head) */}
        <group name="leftAntennaBase" position={[-0.24, 0.94, -0.02]}>
          {/* Soft rubber attachment socket */}
          <Sphere args={[0.075, 12, 12]} scale={[1, 0.5, 1]} position={[0, -0.01, 0]} material={matteBlackMaterial} />
          {/* Base silver chrome rod tube */}
          <Cylinder args={[0.024, 0.035, 0.22, 12]} material={chromeMaterial} />
          
          <group name="leftAntennaMid" position={[0, 0.2, 0]}>
            {/* Mid curved silver segment */}
            <Cylinder args={[0.018, 0.024, 0.22, 12]} material={chromeMaterial} />
            
            <group name="leftAntennaTop" position={[0, 0.2, 0]}>
              {/* Thin topmost antenna rod */}
              <Cylinder args={[0.012, 0.018, 0.22, 12]} material={chromeMaterial} />
              
              {/* Glowing Pink Round Bulb Tip - just like the reference photo */}
              <Sphere args={[0.075, 16, 16]} position={[0, 0.14, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
            </group>
          </group>
        </group>

        {/* Right Antenna chain (curves outwards on top of head) */}
        <group name="rightAntennaBase" position={[0.24, 0.94, -0.02]}>
          {/* Soft rubber socket link */}
          <Sphere args={[0.075, 12, 12]} scale={[1, 0.5, 1]} position={[0, -0.01, 0]} material={matteBlackMaterial} />
          {/* Base silver chrome segment */}
          <Cylinder args={[0.024, 0.035, 0.22, 12]} material={chromeMaterial} />
          
          <group name="rightAntennaMid" position={[0, 0.2, 0]}>
            {/* Mid segment */}
            <Cylinder args={[0.018, 0.024, 0.22, 12]} material={chromeMaterial} />
            
            <group name="rightAntennaTop" position={[0, 0.2, 0]}>
              {/* Thin top segment */}
              <Cylinder args={[0.012, 0.018, 0.22, 12]} material={chromeMaterial} />
              
              {/* Glowing Pink Bulb Tip */}
              <Sphere args={[0.075, 16, 16]} position={[0, 0.14, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
            </group>
          </group>
        </group>

      </group>

      {/* Support neck collar */}
      <group ref={neckRef} position={[0, -0.92, -0.1]}>
        <Cylinder args={[0.16, 0.22, 0.38, 20]} material={matteBlackMaterial} />
        <Cylinder args={[0.25, 0.25, 0.08, 18]} position={[0, -0.16, 0]} material={chromeMaterial} />
      </group>

      {/* Halo Cyber rings surrounding bot */}
      <group ref={haloRef} position={[0, -0.3, -0.15]}>
        <Torus args={[1.56, 0.032, 12, 60]} rotation={[Math.PI / 2.1, 0.04, 0]} material={state === "listening" ? neonCyanMaterial : neonPinkMaterial} />
        <Torus ref={innerHaloRef} args={[1.34, 0.016, 8, 48]} rotation={[Math.PI / 2.3, -0.04, 0]}>
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.0} />
        </Torus>
      </group>

      {/* Fine Outer basic alignment ring */}
      <Torus ref={outerGyroRef} args={[2.0, 0.008, 4, 64]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </Torus>

    </group>
  );
};

const VirtualAssistant3D = ({ state }: Assistant3DProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="w-full h-full relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer ambient glow halo backplate behind the head */}
      <div 
        className={`absolute inset-0 m-auto rounded-full blur-[45px] pointer-events-none transition-all duration-1000 ${
          state === "thinking"
            ? "bg-purple-600/30 w-32 h-32 scale-125 opacity-100"
            : state === "listening"
            ? "bg-cyan-500/25 w-30 h-30 scale-110 opacity-100"
            : state === "speaking"
            ? "bg-[#ff007f]/24 w-32 h-32 scale-115 opacity-100"
            : state === "excited"
            ? "bg-fuchsia-500/35 w-34 h-34 scale-135 opacity-100"
            : state === "happy"
            ? "bg-emerald-500/20 w-32 h-32 scale-115 opacity-100"
            : state === "surprised"
            ? "bg-amber-500/25 w-34 h-34 scale-125 opacity-100"
            : state === "greeting"
            ? "bg-pink-500/24 w-32 h-32 scale-120 opacity-100"
            : "bg-pink-500/10 w-24 h-24 opacity-60"
        }`} 
      />
      <Canvas camera={{ position: [0, 0.1, 4.4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.28} />
        <CyberAssistant state={state} isHovered={isHovered} />
      </Canvas>
    </div>
  );
};

export default VirtualAssistant3D;
