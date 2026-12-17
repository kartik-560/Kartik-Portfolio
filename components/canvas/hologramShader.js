import * as THREE from 'three';

/**
 * Patches any MeshStandardMaterial / MeshPhysicalMaterial via onBeforeCompile
 * with a world-space Y-plane hologram scan transition:
 *  - Above uScanY: original PBR material with studio lighting & shadows
 *  - At uScanY (+/- 0.045): bright white-cyan emissive laser ring
 *  - Below uScanY: translucent #00D4FF hologram with Fresnel rim, scanlines, and grid modulation
 */
export function patchMaterialWithHologram(material, sharedUniforms) {
  if (!material || material.userData?.hologramPatched) return material;

  material.transparent = true;
  material.depthWrite = true;
  material.userData = { ...material.userData, hologramPatched: true };
  material.customProgramCacheKey = () => 'clay-hologram-scan-v1';

  const prevOnBeforeCompile = material.onBeforeCompile;

  material.onBeforeCompile = (shader, renderer) => {
    if (prevOnBeforeCompile) {
      prevOnBeforeCompile(shader, renderer);
    }

    shader.uniforms.uScanY = sharedUniforms.uScanY;
    shader.uniforms.uScanProgress = sharedUniforms.uScanProgress;
    shader.uniforms.uTime = sharedUniforms.uTime;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vWorldPositionH;
        varying vec3 vWorldNormalH;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 hWorldPos = modelMatrix * vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hWorldPos = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        #endif
        vWorldPositionH = hWorldPos.xyz;
        vWorldNormalH = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uScanY;
        uniform float uScanProgress;
        uniform float uTime;
        varying vec3 vWorldPositionH;
        varying vec3 vWorldNormalH;`
      )
      .replace(
        '#include <dithering_fragment>',
        `#include <dithering_fragment>
        if (uScanProgress > 0.005) {
          float distToPlane = vWorldPositionH.y - uScanY;

          // 1.0 below the scan plane (hologram), 0.0 above (solid)
          float belowMask = 1.0 - smoothstep(-0.025, 0.025, distToPlane);

          // Bright laser band right at uScanY (+/- 0.045)
          float ringMask = 1.0 - smoothstep(0.0, 0.045, abs(distToPlane));
          ringMask *= smoothstep(0.0, 0.04, uScanProgress) * (1.0 - smoothstep(0.96, 1.0, uScanProgress));

          // Fresnel rim lighting
          vec3 viewDirW = normalize(cameraPosition - vWorldPositionH);
          float fresnel = pow(1.0 - clamp(abs(dot(normalize(vWorldNormalH), viewDirW)), 0.0, 1.0), 2.1);

          // Horizontal scanlines
          float scanlines = 0.5 + 0.5 * sin(vWorldPositionH.y * 54.0 - uTime * 4.0);
          scanlines = mix(0.65, 1.15, scanlines);

          // Subtle architectural wireframe/grid modulation
          float gridX = abs(fract(vWorldPositionH.x * 10.0) - 0.5);
          float gridZ = abs(fract(vWorldPositionH.z * 10.0) - 0.5);
          float gridLine = smoothstep(0.42, 0.49, max(gridX, gridZ));

          // Warm Alabaster (#FAF6F0) subtle rim & wireframe + Signal Orange (#FF8A00) leading laser edge
          vec3 alabaster = vec3(0.98, 0.965, 0.941);
          vec3 signalOrange = vec3(1.0, 0.541, 0.0);

          float rimHighlight = fresnel * 0.65 + gridLine * 0.25;
          vec3 scannedTint = mix(gl_FragColor.rgb, alabaster, clamp(rimHighlight * 0.48, 0.0, 0.55));
          scannedTint *= scanlines;

          // Keep avatar solid & sculptural while adding subtle architectural scan
          gl_FragColor.rgb = mix(gl_FragColor.rgb, scannedTint, belowMask);
          gl_FragColor.a = 1.0;

          // Razor-sharp Signal Orange leading laser edge at uScanY
          vec3 ringColor = mix(signalOrange, alabaster, 0.35) * 2.0;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, ringColor, ringMask * 0.92);
        }`
      );
  };

  material.needsUpdate = true;
  return material;
}

/**
 * Creates a matte clay MeshStandardMaterial with the hologram scan shader applied.
 */
export function createHologramClayMaterial({
  color = '#E8DFD3',
  roughness = 0.72,
  metalness = 0.06,
  sharedUniforms,
}) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
  });

  return patchMaterialWithHologram(material, sharedUniforms);
}
