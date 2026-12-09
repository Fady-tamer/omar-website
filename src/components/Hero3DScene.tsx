"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function GeometricSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const orbitersRef = useRef<THREE.Group>(null);
  const cardLeftRef = useRef<THREE.Group>(null);
  const cardRightRef = useRef<THREE.Group>(null);

  const [hovered, setHovered] = useState(false);
  const spinImpulse = useRef(0);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const t = state.clock.elapsedTime;
    const speedMult = hovered ? 1.65 : 1;

    // Decay click-spin impulse smoothly
    spinImpulse.current = THREE.MathUtils.lerp(spinImpulse.current, 0, 0.05);

    // Smooth cursor-follow parallax tilt
    const targetX = state.pointer.y * 0.26;
    const targetY = state.pointer.x * 0.42;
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
      ringRef.current.rotation.z += delta * 0.28 * speedMult;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.7) * 0.12;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.18 * speedMult;
      outerRingRef.current.rotation.y += delta * 0.12 * speedMult;
    }

    if (prismRef.current) {
      prismRef.current.rotation.y +=
        delta * (0.35 * speedMult + spinImpulse.current);
      prismRef.current.rotation.x = Math.sin(t * 0.6) * 0.18;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.22 * speedMult;
      wireframeRef.current.rotation.z += delta * 0.14 * speedMult;
      const pulse = 1.34 + Math.sin(t * 1.4) * 0.04;
      wireframeRef.current.scale.setScalar(pulse);
    }

    if (orbitersRef.current) {
      orbitersRef.current.rotation.y += delta * 0.55 * speedMult;
      orbitersRef.current.rotation.z = Math.sin(t * 0.5) * 0.22;
    }

    if (cardLeftRef.current) {
      cardLeftRef.current.position.y = 0.72 + Math.sin(t * 1.2) * 0.09;
      cardLeftRef.current.rotation.z = -0.08 + Math.sin(t * 0.9) * 0.05;
    }

    if (cardRightRef.current) {
      cardRightRef.current.position.y = -0.68 + Math.cos(t * 1.1) * 0.09;
      cardRightRef.current.rotation.z = 0.06 + Math.cos(t * 0.85) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => {
        spinImpulse.current = 8;
      }}
    >
      <Float
        speed={reducedMotion ? 0 : 2.1}
        rotationIntensity={reducedMotion ? 0 : 0.4}
        floatIntensity={reducedMotion ? 0 : 0.7}
      >
        {/* Central Navy Sculptural Octahedron Prism */}
        <mesh ref={prismRef} position={[0, 0.05, 0]} castShadow receiveShadow>
          <octahedronGeometry args={[1.02, 0]} />
          <meshStandardMaterial
            color="#0F1E36"
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>

        {/* Breathing Translucent Glassy Outer Frame */}
        <mesh ref={wireframeRef} position={[0, 0.05, 0]} scale={1.34}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.26}
            roughness={0.12}
            metalness={0.05}
            wireframe
          />
        </mesh>

        {/* Warm Cream Primary Orbiting Ring */}
        <mesh
          ref={ringRef}
          position={[0, 0.05, 0]}
          rotation={[Math.PI / 2.6, 0.3, 0]}
        >
          <torusGeometry args={[1.62, 0.045, 24, 96]} />
          <meshStandardMaterial
            color="#E6D5B8"
            roughness={0.3}
            metalness={0.25}
          />
        </mesh>

        {/* Counter-Rotating Thin Navy Orbit Ring */}
        <mesh
          ref={outerRingRef}
          position={[0, 0.05, 0]}
          rotation={[-Math.PI / 3.2, -0.45, 0.2]}
        >
          <torusGeometry args={[1.95, 0.022, 20, 96]} />
          <meshStandardMaterial
            color="#0F1E36"
            roughness={0.35}
            metalness={0.35}
          />
        </mesh>

        {/* Orbiting Satellite Nodes */}
        <group ref={orbitersRef} position={[0, 0.05, 0]}>
          <mesh position={[1.95, 0, 0]}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial
              color="#FFFFFF"
              roughness={0.18}
              metalness={0.2}
            />
          </mesh>
          <mesh position={[-1.4, 0.95, 0.85]}>
            <octahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial
              color="#E6D5B8"
              roughness={0.25}
              metalness={0.25}
            />
          </mesh>
          <mesh position={[0.45, -1.2, -1.35]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial
              color="#0F1E36"
              roughness={0.25}
              metalness={0.35}
            />
          </mesh>
        </group>

        {/* Layered UI Card Plane - Crisp White */}
        <group
          ref={cardLeftRef}
          position={[-1.15, 0.72, -0.55]}
          rotation={[0.18, 0.35, -0.08]}
        >
          <RoundedBox args={[1.35, 0.86, 0.06]} radius={0.04} smoothness={4}>
            <meshStandardMaterial
              color="#FFFFFF"
              roughness={0.25}
              metalness={0.05}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.55, 0.16, 0.04]}
            radius={0.03}
            smoothness={4}
            position={[0, 0.16, 0.05]}
          >
            <meshStandardMaterial
              color="#0F1E36"
              roughness={0.3}
              metalness={0.2}
            />
          </RoundedBox>
        </group>

        {/* Layered UI Card Plane - Warm Cream */}
        <group
          ref={cardRightRef}
          position={[1.22, -0.68, 0.42]}
          rotation={[-0.15, -0.4, 0.06]}
        >
          <RoundedBox args={[1.15, 0.72, 0.06]} radius={0.04} smoothness={4}>
            <meshStandardMaterial
              color="#E6D5B8"
              roughness={0.38}
              metalness={0.1}
            />
          </RoundedBox>
        </group>
      </Float>

      {/* Atmospheric Studio Sparkles */}
      {!reducedMotion && (
        <Sparkles
          count={26}
          scale={4.8}
          size={2.2}
          speed={0.45}
          opacity={0.55}
          color="#0F1E36"
        />
      )}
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
      camera={{ position: [0, 0.2, 5.2], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      {/* Warm Cream & Crisp Studio Lighting */}
      <ambientLight intensity={1.05} color="#FAF7F2" />
      <directionalLight position={[4, 5, 4]} intensity={1.65} color="#FFFFFF" />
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
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.65}
        rotateSpeed={0.65}
        dampingFactor={0.08}
        enableDamping
      />
    </Canvas>
  );
}
