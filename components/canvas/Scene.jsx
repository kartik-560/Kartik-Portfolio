'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import StudioDesk from './StudioDesk';
import AvatarRig from './AvatarRig';
import { createWoodFloorTextures } from './woodTexture';

function StudioRoom({ roomRef, scanRingRef, scrollStateRef, shadowSize }) {
  const spotRef = useRef();
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.03, -0.45, 0.06);
    return obj;
  }, []);

  const woodTextures = useMemo(() => createWoodFloorTextures({ repeatX: 5, repeatY: 5 }), []);

  // Custom vertical alpha-fade volumetric light beam shader
  const beamMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color('#FFF1DC') },
        uOpacity: { value: 0.045 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          // Top of cone is vUv.y = 1.0, bottom is vUv.y = 0.0
          float fadeBottom = smoothstep(0.0, 0.55, vUv.y);
          float fadeTop = 1.0 - smoothstep(0.88, 1.0, vUv.y);
          gl_FragColor = vec4(uColor, uOpacity * fadeBottom * fadeTop);
        }
      `,
    });
  }, []);

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTarget;
    }
    return () => {
      woodTextures.colorMap.dispose();
      woodTextures.roughnessMap.dispose();
      woodTextures.bumpMap.dispose();
      beamMaterial.dispose();
    };
  }, [woodTextures, beamMaterial, spotTarget]);

  useFrame(() => {
    const detach = scrollStateRef.current.detachProgress;
    const scan = scrollStateRef.current.scanProgress;
    const exit = scrollStateRef.current.exitProgress;

    if (roomRef.current) {
      // Only visible once Act 1 Hero card begins tilting away
      const enter = THREE.MathUtils.smoothstep(detach, 0.15, 0.55);
      const visibility = THREE.MathUtils.clamp(enter * (1 - exit), 0, 1);
      roomRef.current.visible = visibility > 0.01;

      if (spotRef.current) {
        spotRef.current.intensity = 28 * visibility;
      }
      beamMaterial.uniforms.uOpacity.value = 0.045 * visibility;
    }

    if (scanRingRef.current) {
      const activeScan = scan > 0.01 && scan < 0.99 && exit < 0.5;
      scanRingRef.current.visible = activeScan;
      scanRingRef.current.position.y = THREE.MathUtils.lerp(-0.95, 1.05, scan);
    }
  });

  return (
    <>
      <primitive object={spotTarget} />

      <group ref={roomRef} position={[0, -0.98, 0]} visible={false}>
        {/* Procedural Walnut / Oak Hardwood Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[16, 14]} />
          <meshStandardMaterial
            map={woodTextures.colorMap}
            roughnessMap={woodTextures.roughnessMap}
            bumpMap={woodTextures.bumpMap}
            bumpScale={0.015}
            roughness={0.55}
            metalness={0.05}
          />
        </mesh>

        {/* Ultra-Low Slate Floor Riser + Flush #FF8A00 Amber Ring */}
        <mesh position={[0.03, 0.012, 0.06]} receiveShadow>
          <cylinderGeometry args={[0.88, 0.92, 0.024, 64]} />
          <meshStandardMaterial color="#181716" roughness={0.78} metalness={0.2} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.03, 0.025, 0.06]}>
          <ringGeometry args={[0.855, 0.872, 64]} />
          <meshStandardMaterial
            color="#FF8A00"
            emissive="#FF8A00"
            emissiveIntensity={1.15}
            roughness={0.35}
          />
        </mesh>

        {/* Back Wall (Matte Warm Charcoal Plaster #1E1C1A) */}
        <group position={[0, 2.75, -3.6]}>
          <mesh receiveShadow>
            <planeGeometry args={[12, 5.5]} />
            <meshStandardMaterial color="#1E1C1A" roughness={0.92} metalness={0.05} />
          </mesh>
          {/* Subtle Vertical Architectural Paneling Seams */}
          {[-3.6, -1.8, 0, 1.8, 3.6].map((xPos) => (
            <mesh key={xPos} position={[xPos, 0, 0.008]}>
              <boxGeometry args={[0.02, 5.5, 0.01]} />
              <meshStandardMaterial color="#141312" roughness={0.9} />
            </mesh>
          ))}
          {/* Dark Baseboard (Skirting) */}
          <mesh position={[0, -2.68, 0.025]} receiveShadow>
            <boxGeometry args={[12, 0.14, 0.05]} />
            <meshStandardMaterial color="#121110" roughness={0.85} />
          </mesh>
        </group>

        {/* Left Side Wall (Angled ~12 deg outward toward camera) */}
        <group position={[-5.3, 2.75, -0.5]} rotation={[0, Math.PI / 2 - 0.21, 0]}>
          <mesh receiveShadow>
            <planeGeometry args={[7.5, 5.5]} />
            <meshStandardMaterial color="#1E1C1A" roughness={0.92} metalness={0.05} />
          </mesh>
          <mesh position={[0, -2.68, 0.025]} receiveShadow>
            <boxGeometry args={[7.5, 0.14, 0.05]} />
            <meshStandardMaterial color="#121110" roughness={0.85} />
          </mesh>
        </group>

        {/* Right Side Wall (Angled ~12 deg outward toward camera) */}
        <group position={[5.3, 2.75, -0.5]} rotation={[0, -Math.PI / 2 + 0.21, 0]}>
          <mesh receiveShadow>
            <planeGeometry args={[7.5, 5.5]} />
            <meshStandardMaterial color="#1E1C1A" roughness={0.92} metalness={0.05} />
          </mesh>
          <mesh position={[0, -2.68, 0.025]} receiveShadow>
            <boxGeometry args={[7.5, 0.14, 0.05]} />
            <meshStandardMaterial color="#121110" roughness={0.85} />
          </mesh>
        </group>

        {/* Studio Ceiling Plane (#141312) */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.4, -0.5]}>
          <planeGeometry args={[14, 9]} />
          <meshStandardMaterial color="#141312" roughness={0.95} metalness={0.05} />
        </mesh>

        {/* Overhead Cylindrical Roof Spotlight Housing */}
        <group position={[0.03, 5.18, 0.06]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.2, 0.42, 32]} />
            <meshStandardMaterial color="#111113" roughness={0.35} metalness={0.6} />
          </mesh>
          {/* Warm Tungsten Lens */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.212, 0]}>
            <circleGeometry args={[0.17, 32]} />
            <meshBasicMaterial color="#FFF1DC" />
          </mesh>
        </group>

        {/* Subtle Volumetric Light Cone */}
        <mesh position={[0.03, 2.6, 0.06]} material={beamMaterial}>
          <cylinderGeometry args={[0.17, 1.95, 4.9, 48, 1, true]} />
        </mesh>

        {/* Primary Roof SpotLight (Tungsten-Studio White #FFF1DC) */}
        <spotLight
          ref={spotRef}
          position={[0.03, 4.95, 0.06]}
          color="#FFF1DC"
          intensity={0}
          angle={0.48}
          penumbra={0.85}
          decay={1.5}
          distance={12}
          castShadow
          shadow-mapSize-width={shadowSize}
          shadow-mapSize-height={shadowSize}
          shadow-bias={-0.0005}
        />
      </group>

      {/* Active Signal Orange Scan Ring */}
      <mesh ref={scanRingRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.56, 0.59, 64]} />
        <meshBasicMaterial color="#FF8A00" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function ChoreographedStage({ scrollStateRef, shadowSize }) {
  const { camera, size } = useThree();
  const isCompact = size.width < 1024;
  const deskGroupRef = useRef();
  const avatarGroupRef = useRef();
  const roomRef = useRef();
  const scanRingRef = useRef();
  const hemiLightRef = useRef();
  const studioLightRef = useRef();
  const rimLightRef = useRef();
  const wallBounceRef = useRef();
  const contactShadowRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });
  const [roomActive, setRoomActive] = useState(false);

  // Zero per-frame allocations: pre-allocated scratch vectors
  const act1Pos = useMemo(() => new THREE.Vector3(), []);
  const act2Pos = useMemo(() => new THREE.Vector3(), []);
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  // Update camera FOV responsively without mutating on every frame
  useEffect(() => {
    const targetFov = isCompact ? 46 : 38;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
  }, [camera, isCompact]);

  const sharedUniforms = useMemo(
    () => ({
      uScanY: { value: -2.0 },
      uScanProgress: { value: 0.0 },
      uTime: { value: 0.0 },
    }),
    []
  );

  // Subtle mouse-driven parallax (max ±3 degrees)
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    sharedUniforms.uTime.value = t;

    const { detachProgress, scanProgress, exitProgress } = scrollStateRef.current;

    if (!roomActive && detachProgress > 0.02) {
      setRoomActive(true);
    }

    // 1. Update GLSL Scan Shader Uniforms
    sharedUniforms.uScanProgress.value = scanProgress;
    sharedUniforms.uScanY.value = THREE.MathUtils.lerp(-1.05, 1.05, scanProgress);

    // 2. Desk Choreography (Act 1 -> quick clean exit before Studio reveal)
    if (deskGroupRef.current) {
      const deskExit = THREE.MathUtils.smoothstep(detachProgress, 0.0, 0.55);
      const deskScale = THREE.MathUtils.clamp(1 - deskExit, 0.001, 1);
      deskGroupRef.current.visible = deskExit < 0.98;

      if (isCompact) {
        // Mobile/Tablet: Centered at X=0, positioned in lower half of Hero
        deskGroupRef.current.position.set(
          0 + deskExit * 2.4,
          -1.25 + deskExit * 0.6,
          -0.2
        );
        deskGroupRef.current.rotation.set(0.08, -0.58 + deskExit * 0.4, 0);
        deskGroupRef.current.scale.setScalar(0.72 * deskScale);
      } else {
        // Desktop (>= 1024px): Unchanged
        deskGroupRef.current.position.set(
          1.8 + deskExit * 2.8,
          -0.75 + deskExit * 0.6,
          -0.4
        );
        deskGroupRef.current.rotation.set(0.08, -0.58 + deskExit * 0.4, 0);
        deskGroupRef.current.scale.setScalar(1.07 * deskScale);
      }
    }

    if (contactShadowRef.current) {
      contactShadowRef.current.visible = !isCompact && detachProgress < 0.45;
    }

    // 3. Avatar Choreography (Seated on blue chair -> Standing in 3-Wall Studio)
    if (avatarGroupRef.current) {
      if (isCompact) {
        act1Pos.set(-0.23, -1.38, 0.30);
        act2Pos.set(0.03, -0.78, 0.06);
      } else {
        act1Pos.set(1.46, -0.94, 0.34);
        act2Pos.set(0.03, -0.96, 0.06);
      }

      targetPos.copy(act1Pos).lerp(act2Pos, detachProgress);

      targetPos.y += Math.sin(detachProgress * Math.PI) * 0.45;
      targetPos.y -= exitProgress * 2.4;

      avatarGroupRef.current.position.copy(targetPos);

      const rotY = THREE.MathUtils.lerp(2.43, 0.0, detachProgress);
      avatarGroupRef.current.rotation.y = rotY;

      const baseSeated = isCompact ? 0.97 : 1.44;
      const baseStanding = isCompact ? 1.38 : 1.68;
      const avatarScale =
        THREE.MathUtils.lerp(baseSeated, baseStanding, detachProgress) *
        (1 - exitProgress * 0.85);
      avatarGroupRef.current.scale.setScalar(Math.max(0.001, avatarScale));
      avatarGroupRef.current.visible = exitProgress < 0.96;
    }

    // 4. Lighting Crossfade (Act 1 Warm Daylight -> Act 2 Roof Spotlight + Rim Separation)
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.95, 0.38, detachProgress);
    }
    if (studioLightRef.current) {
      studioLightRef.current.intensity = THREE.MathUtils.lerp(2.2, 0.0, detachProgress);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        0.0,
        2.4 * (1 - exitProgress),
        detachProgress
      );
    }
    if (wallBounceRef.current) {
      wallBounceRef.current.intensity = THREE.MathUtils.lerp(
        0.0,
        1.6 * (1 - exitProgress),
        detachProgress
      );
    }

    // 5. Damped Camera Parallax (max ±3 deg ≈ ±0.052 rad)
    const maxAngle = 0.052;
    const targetCamX =
      (isCompact ? 0.0 : THREE.MathUtils.lerp(0.2, 0.0, detachProgress)) +
      mouseRef.current.x * (isCompact ? 0.1 : 0.25);
    const targetCamY =
      (isCompact
        ? THREE.MathUtils.lerp(1.15, 0.6, detachProgress)
        : THREE.MathUtils.lerp(0.95, 0.45, detachProgress)) -
      mouseRef.current.y * (isCompact ? 0.08 : 0.16);
    const targetCamZ = isCompact
      ? THREE.MathUtils.lerp(6.8, 5.4, detachProgress)
      : THREE.MathUtils.lerp(5.2, 4.5, detachProgress);

    const damp = 1 - Math.exp(-4.5 * delta);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, damp);

    camera.lookAt(
      isCompact ? 0.0 : THREE.MathUtils.lerp(0.55, 0.0, detachProgress),
      isCompact
        ? THREE.MathUtils.lerp(-0.25, 0.15, detachProgress)
        : THREE.MathUtils.lerp(0.1, 0.08, detachProgress),
      0
    );

    camera.rotation.z = THREE.MathUtils.clamp(-mouseRef.current.x * maxAngle * 0.25, -maxAngle, maxAngle);
  });

  return (
    <>
      {/* Fill Light (Soft Hemisphere) */}
      <hemisphereLight ref={hemiLightRef} args={['#FFFDF9', '#1E1C1A', 0.95]} />

      {/* Act 1 Warm Studio Daylight */}
      <directionalLight
        ref={studioLightRef}
        position={[4.5, 6.5, 5.0]}
        intensity={2.2}
        color="#FFF5E6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      {/* Act 2 Rim / Back Separation Lights */}
      <pointLight
        ref={rimLightRef}
        position={[1.6, 1.4, -2.1]}
        intensity={0}
        color="#FF8A00"
        distance={8}
      />
      <pointLight
        ref={wallBounceRef}
        position={[-2.0, 1.8, -1.8]}
        intensity={0}
        color="#E2E8F0"
        distance={9}
      />

      {/* Studio Desk (Act 1) */}
      <StudioDesk deskRef={deskGroupRef} />

      {/* Avatar Rig (Act 1 -> Act 2 -> Act 3) */}
      <AvatarRig
        avatarRef={avatarGroupRef}
        sharedUniforms={sharedUniforms}
        scrollStateRef={scrollStateRef}
      />

      {/* 3-Wall Architectural Studio + Wood Floor + Roof Spotlight (Lazy-mounted on scroll to Act 2) */}
      {roomActive && (
        <StudioRoom
          roomRef={roomRef}
          scanRingRef={scanRingRef}
          scrollStateRef={scrollStateRef}
          shadowSize={shadowSize}
        />
      )}

      {/* Soft Studio Contact Shadow (Act 1) */}
      <group ref={contactShadowRef}>
        <ContactShadows
          position={[1.8, -0.76, -0.4]}
          opacity={0.32}
          scale={6}
          blur={2.4}
          far={2.5}
          color="#44403C"
        />
      </group>
    </>
  );
}

export default function Scene({ scrollStateRef, canvasOpacity = 1, isOffscreen = false }) {
  const [mounted, setMounted] = useState(false);
  const [canRender3D, setCanRender3D] = useState(true);
  const [shadowSize, setShadowSize] = useState(2048);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setShadowSize(window.innerWidth < 1024 ? 512 : 1024);

    if (prefersReduced) {
      setCanRender3D(false);
      return undefined;
    }

    // Defer WebGL mount until after initial hydration / LCP paint
    let idleId;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setMounted(true), { timeout: 600 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(timer);
  }, []);

  if (!canRender3D || !mounted) {
    return (
      <div
        className="fixed inset-0 z-10 pointer-events-none"
        style={{
          opacity: canvasOpacity,
          background: !canRender3D
            ? 'radial-gradient(circle at 50% 45%, rgba(30,28,26,0.92) 0%, rgba(13,13,15,0.96) 100%)'
            : 'transparent',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-300"
      style={{ opacity: canvasOpacity }}
      aria-hidden="true"
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={isOffscreen ? 'demand' : 'always'}
        camera={{ position: [0.2, 0.95, 5.2], fov: 38, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ChoreographedStage scrollStateRef={scrollStateRef} shadowSize={shadowSize} />
      </Canvas>
    </div>
  );
}
