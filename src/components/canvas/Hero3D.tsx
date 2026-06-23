import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, useCursor } from "@react-three/drei";
import * as THREE from "three";

const FloatingWireframe = () => {
  const mesh = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.rotation.y = time / 5;
    mesh.current.rotation.z = time / 10;
    innerRef.current.rotation.y = -time / 2;
  });

  return (
    <group scale={viewport.width > 2 ? 1.4 : 0.8}>
      {/* Outer Wireframe */}
      <mesh ref={mesh}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#4c1d95" wireframe transparent opacity={0.3} />
      </mesh>
      
      {/* Inner Glowing Core */}
      <mesh ref={innerRef}>
        <dodecahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial 
          color="#1e1b4b" 
          emissive="#4338ca" 
          emissiveIntensity={2} 
          flatShading
        />
      </mesh>
      
      {/* Dynamic Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.01, 16, 100]} />
        <meshBasicMaterial color="#4c1d95" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f0ff" />
        <FloatingWireframe />
      </Canvas>
    </div>
  );
};

export default Hero3D;
