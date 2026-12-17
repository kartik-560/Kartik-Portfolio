'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useGLTF } from '@react-three/drei';

function DeskGLBModel() {
  const { scene } = useGLTF('/models/desk.glb');
  return <primitive object={scene} />;
}

function CodeLine({ position, width, color, speed, offset }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    const pulse = 0.72 + 0.28 * Math.sin(t);
    meshRef.current.scale.x = pulse;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={[width, 0.022]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function StudioDeskProxy() {
  return (
    <group>
      {/* Geometric Orange & Ochre Rug */}
      <group position={[0, -0.02, 0.15]}>
        <RoundedBox args={[3.4, 0.03, 2.5]} radius={0.015} smoothness={4} receiveShadow>
          <meshStandardMaterial color="#EFE4D4" roughness={0.92} />
        </RoundedBox>
        <mesh position={[-0.75, 0.018, 0]} receiveShadow>
          <boxGeometry args={[1.1, 0.008, 2.1]} />
          <meshStandardMaterial color="#FF8A00" roughness={0.88} />
        </mesh>
        <mesh position={[0.45, 0.018, 0.35]} receiveShadow>
          <boxGeometry args={[1.2, 0.008, 1.3]} />
          <meshStandardMaterial color="#F2B84B" roughness={0.88} />
        </mesh>
        <mesh position={[0.85, 0.018, -0.55]} receiveShadow>
          <boxGeometry args={[0.7, 0.008, 0.7]} />
          <meshStandardMaterial color="#22408C" roughness={0.88} />
        </mesh>
      </group>

      {/* Studio Desk Tabletop */}
      <RoundedBox
        args={[2.45, 0.08, 1.15]}
        radius={0.03}
        smoothness={4}
        position={[0, 0.76, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#F5EFE6" roughness={0.65} metalness={0.04} />
      </RoundedBox>

      {/* Warm Wood Desk Legs */}
      {[
        [-1.08, 0.37, -0.45],
        [1.08, 0.37, -0.45],
        [-1.08, 0.37, 0.45],
        [1.08, 0.37, 0.45],
      ].map((pos, idx) => (
        <RoundedBox
          key={idx}
          args={[0.075, 0.74, 0.075]}
          radius={0.02}
          smoothness={3}
          position={pos}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#C89B6E" roughness={0.72} />
        </RoundedBox>
      ))}

      {/* Dual Studio Monitors */}
      {/* Left Primary Monitor */}
      <group position={[-0.38, 1.18, -0.28]} rotation={[0, 0.14, 0]}>
        <RoundedBox args={[0.92, 0.56, 0.045]} radius={0.02} smoothness={4} castShadow>
          <meshStandardMaterial color="#292524" roughness={0.5} metalness={0.2} />
        </RoundedBox>
        {/* Screen */}
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.84, 0.48]} />
          <meshStandardMaterial color="#111827" roughness={0.3} emissive="#0B1324" emissiveIntensity={0.6} />
        </mesh>
        {/* Animated Code Lines */}
        <CodeLine position={[-0.18, 0.14, 0.026]} width={0.32} color="#FF8A00" speed={1.4} offset={0} />
        <CodeLine position={[-0.08, 0.08, 0.026]} width={0.48} color="#38BDF8" speed={1.8} offset={1.1} />
        <CodeLine position={[-0.14, 0.02, 0.026]} width={0.36} color="#E2E8F0" speed={1.2} offset={2.3} />
        <CodeLine position={[-0.04, -0.04, 0.026]} width={0.52} color="#34D399" speed={1.6} offset={0.7} />
        <CodeLine position={[-0.16, -0.1, 0.026]} width={0.28} color="#F2B84B" speed={2.0} offset={1.9} />
        {/* Stand */}
        <mesh position={[0, -0.34, -0.02]} castShadow>
          <boxGeometry args={[0.08, 0.16, 0.06]} />
          <meshStandardMaterial color="#78716C" roughness={0.4} metalness={0.5} />
        </mesh>
        <RoundedBox args={[0.28, 0.02, 0.18]} radius={0.008} position={[0, -0.4, 0.02]} castShadow>
          <meshStandardMaterial color="#78716C" roughness={0.4} metalness={0.5} />
        </RoundedBox>
      </group>

      {/* Right Secondary Monitor */}
      <group position={[0.56, 1.16, -0.22]} rotation={[0, -0.22, 0]}>
        <RoundedBox args={[0.78, 0.5, 0.045]} radius={0.02} smoothness={4} castShadow>
          <meshStandardMaterial color="#292524" roughness={0.5} metalness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.7, 0.42]} />
          <meshStandardMaterial color="#0F172A" roughness={0.3} emissive="#0B1324" emissiveIntensity={0.6} />
        </mesh>
        <CodeLine position={[-0.12, 0.11, 0.026]} width={0.34} color="#00D4FF" speed={1.5} offset={0.4} />
        <CodeLine position={[-0.06, 0.04, 0.026]} width={0.42} color="#E2E8F0" speed={1.3} offset={1.7} />
        <CodeLine position={[-0.14, -0.03, 0.026]} width={0.26} color="#FF8A00" speed={1.9} offset={2.8} />
        <CodeLine position={[-0.08, -0.1, 0.026]} width={0.38} color="#38BDF8" speed={1.1} offset={0.9} />
        <mesh position={[0, -0.31, -0.02]} castShadow>
          <boxGeometry args={[0.07, 0.15, 0.05]} />
          <meshStandardMaterial color="#78716C" roughness={0.4} metalness={0.5} />
        </mesh>
        <RoundedBox args={[0.24, 0.02, 0.16]} radius={0.008} position={[0, -0.36, 0.02]} castShadow>
          <meshStandardMaterial color="#78716C" roughness={0.4} metalness={0.5} />
        </RoundedBox>
      </group>

      {/* Mechanical Keyboard & Trackpad */}
      <RoundedBox args={[0.56, 0.028, 0.2]} radius={0.01} position={[-0.12, 0.81, 0.18]} castShadow>
        <meshStandardMaterial color="#44403C" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.16, 0.016, 0.16]} radius={0.008} position={[0.3, 0.805, 0.19]} castShadow>
        <meshStandardMaterial color="#D6CEC2" roughness={0.5} />
      </RoundedBox>

      {/* Ceramic Mug */}
      <group position={[-0.82, 0.86, 0.16]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.06, 0.055, 0.12, 20]} />
          <meshStandardMaterial color="#FF8A00" roughness={0.45} />
        </mesh>
      </group>

      {/* Potted Studio Plant */}
      <group position={[0.98, 0.86, 0.22]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.085, 0.068, 0.14, 20]} />
          <meshStandardMaterial color="#D97757" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.12, 0]} castShadow>
          <dodecahedronGeometry args={[0.11, 1]} />
          <meshStandardMaterial color="#3B7A57" roughness={0.75} />
        </mesh>
        <mesh position={[0.06, 0.18, -0.04]} castShadow>
          <dodecahedronGeometry args={[0.075, 1]} />
          <meshStandardMaterial color="#4B926A" roughness={0.75} />
        </mesh>
      </group>

      {/* Minimalist Studio Chair (behind desk) */}
      <group position={[0, 0, 0.78]}>
        <RoundedBox args={[0.52, 0.07, 0.48]} radius={0.03} position={[0, 0.48, 0]} castShadow>
          <meshStandardMaterial color="#22408C" roughness={0.78} />
        </RoundedBox>
        <RoundedBox args={[0.48, 0.46, 0.07]} radius={0.03} position={[0, 0.76, 0.21]} castShadow>
          <meshStandardMaterial color="#22408C" roughness={0.78} />
        </RoundedBox>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.44, 16]} />
          <meshStandardMaterial color="#57534E" roughness={0.4} metalness={0.6} />
        </mesh>
        <RoundedBox args={[0.48, 0.03, 0.48]} radius={0.015} position={[0, 0.03, 0]} castShadow>
          <meshStandardMaterial color="#44403C" roughness={0.5} metalness={0.4} />
        </RoundedBox>
      </group>
    </group>
  );
}

export default function StudioDesk({ deskRef }) {
  const [hasGLB, setHasGLB] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/models/desk.glb', { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) setHasGLB(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <group ref={deskRef}>
      {hasGLB ? <DeskGLBModel /> : <StudioDeskProxy />}
    </group>
  );
}
