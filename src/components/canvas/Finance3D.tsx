import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Trail } from "@react-three/drei";
import * as THREE from "three";

const TransactionParticle = ({ color, startPos }: { color: string, startPos: [number, number, number] }) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const speed = useMemo(() => 0.05 + Math.random() * 0.1, []);
  const offset = useMemo(() => Math.random() * 10, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime() + offset;
    mesh.current.position.x = startPos[0] + Math.sin(time) * 2;
    mesh.current.position.y = startPos[1] + (time * speed) % 4 - 2;
    mesh.current.position.z = startPos[2] + Math.cos(time) * 0.5;
  });

  return (
    <Trail width={1} length={8} color={new THREE.Color(color)} attenuation={(t) => t * t}>
      <Sphere ref={mesh} args={[0.05, 16, 16]}>
        <meshBasicMaterial color={color} />
      </Sphere>
    </Trail>
  );
};

const Finance3D = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <TransactionParticle color="#a855f7" startPos={[-1, 0, 0]} />
        <TransactionParticle color="#3b82f6" startPos={[1, 0, 0]} />
        <TransactionParticle color="#10b981" startPos={[0, 1, 0]} />
        <TransactionParticle color="#f43f5e" startPos={[0, -1, 0]} />
      </Canvas>
    </div>
  );
};

export default Finance3D;
