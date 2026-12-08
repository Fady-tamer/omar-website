"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function GeometricSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    // Smooth cursor-follow parallax tilt
    const targetX = state.pointer.y * 0.22;
    const targetY = state.pointer.x * 0.35;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.06
    );

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
    if (prismRef.current) {
      prismRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.65}
      >
        {/* Central Navy Sculptural Octahedron Prism */}
        <mesh ref={prismRef} position={[0, 0.05, 0]} castShadow receiveShadow>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#0F1E36"
            roughness={0.22}
            metalness={0.35}
          />
        </mesh>

        {/* Translucent Glassy Outer Frame */}
        <mesh position={[0, 0.05, 0]} scale={1.34}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.22}
            roughness={0.12}
            metalness={0.05}
            wireframe
          />
        </mesh>

        {/* Warm Cream Orbiting Ring */}
        <mesh
          ref={ringRef}
          position={[0, 0.05, 0]}
          rotation={[Math.PI / 2.6, 0.3, 0]}
        >
          <torusGeometry args={[1.62, 0.045, 24, 96]} />
          <meshStandardMaterial
            color="#E6D5B8"
            roughness={0.32}
            metalness={0.2}
          />
        </mesh>

        {/* Layered UI Card Plane - Crisp White */}
        <RoundedBox
          args={[1.35, 0.86, 0.06]}
          radius={0.04}
          smoothness={4}
          position={[-1.15, 0.72, -0.55]}
          rotation={[0.18, 0.35, -0.08]}
        >
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.05} />
        </RoundedBox>

        {/* Accent UI Pill - Navy */}
        <RoundedBox
          args={[0.55, 0.16, 0.04]}
          radius={0.03}
          smoothness={4}
          position={[-1.15, 0.88, -0.49]}
          rotation={[0.18, 0.35, -0.08]}
        >
          <meshStandardMaterial color="#0F1E36" roughness={0.3} metalness={0.2} />
        </RoundedBox>

        {/* Layered UI Card Plane - Warm Cream */}
        <RoundedBox
          args={[1.15, 0.72, 0.06]}
          radius={0.04}
          smoothness={4}
          position={[1.22, -0.68, 0.42]}
          rotation={[-0.15, -0.4, 0.06]}
        >
          <meshStandardMaterial color="#E6D5B8" roughness={0.38} metalness={0.1} />
        </RoundedBox>

        {/* Floating Accent Sphere - White */}
        <mesh position={[1.35, 0.85, -0.25]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.15} />
        </mesh>

        {/* Floating Accent Sphere - Navy */}
        <mesh position={[-1.3, -0.82, 0.35]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#0F1E36" roughness={0.25} metalness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3DScene({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 5.1], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      {/* Warm Cream & Crisp Studio Lighting */}
      <ambientLight intensity={1.05} color="#FAF7F2" />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.65}
        color="#FFFFFF"
      />
      <directionalLight
        position={[-4, -3, 2]}
        intensity={0.85}
        color="#E6D5B8"
      />
      <pointLight position={[0, 2, 3]} intensity={0.7} color="#FAF7F2" />

      <GeometricSculpture reducedMotion={reducedMotion} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.65}
        dampingFactor={0.08}
        enableDamping
      />
    </Canvas>
  );
}
