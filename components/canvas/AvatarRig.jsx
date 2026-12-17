'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { createHologramClayMaterial, patchMaterialWithHologram } from './hologramShader';

/**
 * Tuneable procedural pose angles (delta Euler [x, y, z] in radians applied on top of each bone's rest quaternion).
 */
export const POSE_CONFIG = {
  seated: {
    Hips: [0, 0, 0],
    Spine: [0.06, 0, 0],
    Spine01: [0.05, 0, 0],
    Spine02: [0.05, 0, 0],
    Head: [0.12, 0, 0],
    LeftUpLeg: [-1.45, -0.11, -0.02],
    RightUpLeg: [-1.45, 0.11, 0.02],
    LeftLeg: [1.31, 0, 0],
    RightLeg: [1.31, 0, 0],
    LeftArm: [-0.82, 0.24, 0.56],
    RightArm: [-0.82, -0.24, -0.56],
    LeftForeArm: [-0.42, 1.98, -0.33],
    RightForeArm: [-0.42, -1.98, 0.33],
  },
  standing: {
    Hips: [0, 0, 0],
    Spine: [0, 0, 0],
    Spine01: [0, 0, 0],
    Spine02: [0, 0, 0],
    Head: [0, 0, 0],
    LeftUpLeg: [-0.02, 0.07, 0.02],
    RightUpLeg: [-0.02, -0.07, -0.02],
    LeftLeg: [0.02, 0, 0],
    RightLeg: [0.02, 0, 0],
    LeftArm: [-0.2, -0.02, 0.29],
    RightArm: [-0.2, 0.02, -0.29],
    LeftForeArm: [-2.03, -0.02, 1.22],
    RightForeArm: [-2.03, 0.02, -1.22],
  },
  motion: {
    breathingAmp: 0.015,
    breathingSpeed: 1.6,
    typingAmp: 0.05,
    typingSpeed: 7.5,
    headTiltAmp: 0.02,
  },
};

function findBone(boneList, targetName) {
  const lowerTarget = targetName.toLowerCase();
  const exact = boneList.find((b) => b.name.toLowerCase() === lowerTarget);
  if (exact) return exact;
  return boneList.find((b) => {
    const clean = b.name.toLowerCase().replace(/^(mixamorig|armature)[_:]?/i, '');
    return clean === lowerTarget || clean.endsWith(lowerTarget);
  });
}

function AvatarGLBModel({
  url,
  sharedUniforms,
  fallbackMaterial,
  scrollStateRef,
}) {
  const groupRef = useRef();
  const { scene } = useGLTF(url);

  const normalized = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Scaled down (~0.68x of 1.65 -> ~1.12) so seated hip-to-head fits the 0.48 chair & 0.76 desk
    const targetHeight = 1.12;
    const scale = size.y > 0.0001 ? targetHeight / size.y : 1;

    return {
      scale,
      offset: [-center.x * scale, -box.min.y * scale, -center.z * scale],
    };
  }, [scene]);

  // Capture rest quaternions and standing pose once on load
  const rigData = useMemo(() => {
    const allBones = [];
    scene.traverse((obj) => {
      if (obj.isBone) allBones.push(obj);
    });

    const poseKeys = new Set([
      ...Object.keys(POSE_CONFIG.seated),
      ...Object.keys(POSE_CONFIG.standing),
    ]);

    const entries = {};
    poseKeys.forEach((key) => {
      const bone = findBone(allBones, key);
      if (!bone) return;

      const restQuat = bone.quaternion.clone();
      const standingArr = POSE_CONFIG.standing[key] || [0, 0, 0];
      const standingDelta = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(standingArr[0], standingArr[1], standingArr[2], 'XYZ')
      );

      entries[key] = {
        bone,
        restQuat,
        standingQuat: restQuat.clone().multiply(standingDelta),
      };
    });

    return {
      boneCount: allBones.length,
      entries,
    };
  }, [scene]);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material && child.material.isMeshStandardMaterial) {
          patchMaterialWithHologram(child.material, sharedUniforms);
        } else {
          child.material = fallbackMaterial;
        }
      }
    });
  }, [scene, sharedUniforms, fallbackMaterial]);

  const tempQuat = useMemo(() => new THREE.Quaternion(), []);
  const seatedQuat = useMemo(() => new THREE.Quaternion(), []);
  const standingQuat = useMemo(() => new THREE.Quaternion(), []);
  const deltaQuat = useMemo(() => new THREE.Quaternion(), []);
  const euler = useMemo(() => new THREE.Euler(0, 0, 0, 'XYZ'), []);

  useFrame(({ clock }) => {
    if (rigData.boneCount === 0) return;

    const t = clock.getElapsedTime();
    const detach = THREE.MathUtils.clamp(scrollStateRef?.current?.detachProgress ?? 0, 0, 1);
    const { breathingAmp, breathingSpeed, typingAmp, typingSpeed, headTiltAmp } =
      POSE_CONFIG.motion;

    const typingWeight = 1 - THREE.MathUtils.smoothstep(detach, 0.0, 0.2);

    Object.entries(rigData.entries).forEach(([key, entry]) => {
      const sArr = POSE_CONFIG.seated[key] || [0, 0, 0];
      euler.set(sArr[0], sArr[1], sArr[2], 'XYZ');
      deltaQuat.setFromEuler(euler);
      seatedQuat.copy(entry.restQuat).multiply(deltaQuat);

      const stArr = POSE_CONFIG.standing[key] || [0, 0, 0];
      euler.set(stArr[0], stArr[1], stArr[2], 'XYZ');
      deltaQuat.setFromEuler(euler);
      standingQuat.copy(entry.restQuat).multiply(deltaQuat);

      tempQuat.copy(seatedQuat).slerp(standingQuat, detach);

      if (key === 'Spine' || key === 'Spine01' || key === 'Spine02') {
        const breath = Math.sin(t * breathingSpeed) * breathingAmp;
        euler.set(breath, 0, 0);
        deltaQuat.setFromEuler(euler);
        tempQuat.multiply(deltaQuat);
      } else if (key === 'Head') {
        const nod = Math.sin(t * 0.85) * headTiltAmp;
        const look = Math.cos(t * 0.55) * headTiltAmp * 0.7;
        euler.set(nod, look, 0);
        deltaQuat.setFromEuler(euler);
        tempQuat.multiply(deltaQuat);
      } else if ((key === 'LeftForeArm' || key === 'RightForeArm') && typingWeight > 0.01) {
        const phase = key === 'LeftForeArm' ? 0 : Math.PI;
        const typeBob = Math.sin(t * typingSpeed + phase) * typingAmp * typingWeight;
        euler.set(typeBob, 0, 0);
        deltaQuat.setFromEuler(euler);
        tempQuat.multiply(deltaQuat);
      }

      entry.bone.quaternion.copy(tempQuat);
    });
  });

  return (
    <group ref={groupRef} position={normalized.offset} scale={normalized.scale}>
      <primitive object={scene} />
    </group>
  );
}

function AvatarClayProxy({ materials, headRef, leftArmRef, rightArmRef }) {
  return (
    <group>
      <RoundedBox
        args={[0.46, 0.56, 0.28]}
        radius={0.09}
        smoothness={4}
        position={[0, 0.86, 0]}
        material={materials.clayAccent}
        castShadow
        receiveShadow
      />
      <mesh position={[0, 1.18, 0]} material={materials.clayPrimary} castShadow>
        <cylinderGeometry args={[0.075, 0.085, 0.1, 20]} />
      </mesh>
      <group ref={headRef} position={[0, 1.4, 0]}>
        <RoundedBox
          args={[0.34, 0.34, 0.32]}
          radius={0.11}
          smoothness={5}
          material={materials.clayPrimary}
          castShadow
          receiveShadow
        />
        <RoundedBox
          args={[0.28, 0.08, 0.05]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.02, 0.155]}
          material={materials.clayDark}
          castShadow
        />
        <RoundedBox
          args={[0.36, 0.11, 0.34]}
          radius={0.05}
          smoothness={4}
          position={[0, 0.15, -0.01]}
          material={materials.clayOrange}
          castShadow
        />
      </group>
      <group ref={leftArmRef} position={[-0.3, 1.04, 0.04]} rotation={[0.35, 0, 0.12]}>
        <RoundedBox
          args={[0.13, 0.42, 0.13]}
          radius={0.055}
          smoothness={4}
          position={[0, -0.18, 0]}
          material={materials.clayPrimary}
          castShadow
        />
      </group>
      <group ref={rightArmRef} position={[0.3, 1.04, 0.04]} rotation={[0.35, 0, -0.12]}>
        <RoundedBox
          args={[0.13, 0.42, 0.13]}
          radius={0.055}
          smoothness={4}
          position={[0, -0.18, 0]}
          material={materials.clayPrimary}
          castShadow
        />
      </group>
      <RoundedBox
        args={[0.42, 0.2, 0.26]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.52, 0]}
        material={materials.clayDark}
        castShadow
      />
      <RoundedBox
        args={[0.15, 0.48, 0.16]}
        radius={0.05}
        smoothness={4}
        position={[-0.12, 0.24, 0.02]}
        material={materials.clayDark}
        castShadow
      />
      <RoundedBox
        args={[0.15, 0.48, 0.16]}
        radius={0.05}
        smoothness={4}
        position={[0.12, 0.24, 0.02]}
        material={materials.clayDark}
        castShadow
      />
    </group>
  );
}

export default function AvatarRig({
  avatarRef,
  sharedUniforms,
  scrollStateRef,
}) {
  const [glbUrl, setGlbUrl] = useState(null);
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useEffect(() => {
    let active = true;
    const candidates = ['/asset/man-rigged.glb', '/models/avatar.glb'];

    (async () => {
      for (const candidate of candidates) {
        try {
          const res = await fetch(candidate, { method: 'HEAD' });
          if (active && res.ok) {
            setGlbUrl(candidate);
            return;
          }
        } catch {
          // continue
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const materials = useMemo(() => {
    return {
      clayPrimary: createHologramClayMaterial({
        color: '#EFE8DD',
        roughness: 0.7,
        metalness: 0.05,
        sharedUniforms,
      }),
      clayAccent: createHologramClayMaterial({
        color: '#22408C',
        roughness: 0.65,
        metalness: 0.08,
        sharedUniforms,
      }),
      clayOrange: createHologramClayMaterial({
        color: '#FF8A00',
        roughness: 0.55,
        metalness: 0.08,
        sharedUniforms,
      }),
      clayDark: createHologramClayMaterial({
        color: '#292524',
        roughness: 0.62,
        metalness: 0.12,
        sharedUniforms,
      }),
    };
  }, [sharedUniforms]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useFrame(({ clock }) => {
    if (glbUrl) return;
    const t = clock.getElapsedTime();
    const detach = scrollStateRef?.current?.detachProgress ?? 0;

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.06 * (1 - detach * 0.5);
      headRef.current.rotation.x = Math.sin(t * 1.4) * 0.03;
    }

    if (leftArmRef.current && rightArmRef.current) {
      const typingBob = Math.sin(t * 6.0) * 0.04 * (1 - detach);
      leftArmRef.current.rotation.x = 0.55 * (1 - detach) + 0.08 * detach + typingBob;
      rightArmRef.current.rotation.x = 0.55 * (1 - detach) + 0.08 * detach - typingBob;
    }
  });

  return (
    <group ref={avatarRef}>
      {glbUrl ? (
        <AvatarGLBModel
          url={glbUrl}
          sharedUniforms={sharedUniforms}
          fallbackMaterial={materials.clayPrimary}
          scrollStateRef={scrollStateRef}
        />
      ) : (
        <AvatarClayProxy
          materials={materials}
          headRef={headRef}
          leftArmRef={leftArmRef}
          rightArmRef={rightArmRef}
        />
      )}
    </group>
  );
}
