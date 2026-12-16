"use client";

import { useRef } from "react";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

const nodePositions: [number, number, number][] = [
  [-1.15, 0.72, 0.15],
  [1.12, 0.58, -0.18],
  [-0.82, -0.92, 0.28],
  [0.76, -1.02, -0.12],
  [0.05, 1.42, -0.2],
  [-1.42, -0.18, -0.32],
  [1.42, -0.12, 0.22],
];

function Orb({ active, reduceMotion }: { active: boolean; reduceMotion: boolean }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!active || reduceMotion || !group.current) return;
    group.current.rotation.y += delta * 0.11;
    group.current.rotation.x += delta * 0.025;
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.25}
      rotationIntensity={reduceMotion ? 0 : 0.18}
      floatIntensity={reduceMotion ? 0 : 0.35}
    >
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[1.18, 32, 32]} />
          <meshPhysicalMaterial
            color="indigo"
            emissive="midnightblue"
            emissiveIntensity={1.1}
            roughness={0.28}
            metalness={0.18}
            transparent
            opacity={0.82}
            wireframe
          />
        </mesh>
        <mesh scale={0.86}>
          <icosahedronGeometry args={[1.18, 2]} />
          <meshStandardMaterial
            color="royalblue"
            emissive="royalblue"
            emissiveIntensity={0.7}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
        {nodePositions.map((position, index) => (
          <mesh key={position.join("-")} position={position}>
            <sphereGeometry args={[index === 4 ? 0.055 : 0.075, 12, 12]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "cyan" : "slateblue"}
              emissive={index % 2 === 0 ? "cyan" : "slateblue"}
              emissiveIntensity={2}
            />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2.6, 0.15, 0]}>
          <torusGeometry args={[1.65, 0.012, 8, 96]} />
          <meshBasicMaterial color="cyan" transparent opacity={0.32} />
        </mesh>
        <mesh rotation={[Math.PI / 5, 0.8, 0.4]}>
          <torusGeometry args={[1.92, 0.008, 8, 96]} />
          <meshBasicMaterial color="slateblue" transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export function AIOrbScene({ active = true, reduceMotion = false }: { active?: boolean; reduceMotion?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active && !reduceMotion ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 42 }}
      onCreated={({ gl }) => {
        gl.domElement.setAttribute("role", "img");
        gl.domElement.setAttribute("aria-label", "Animated interconnected artificial intelligence sphere");
      }}
    >
      <ambientLight intensity={0.72} />
      <directionalLight position={[3, 3, 4]} color="lightsteelblue" intensity={1.8} />
      <pointLight position={[-3, -2, 3]} color="cyan" intensity={5} distance={8} />
      <Orb active={active} reduceMotion={reduceMotion} />
    </Canvas>
  );
}
