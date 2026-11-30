import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec3 vWorld;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;

  float gridLine(vec2 point, float scale, float thickness) {
    vec2 coord = point * scale;
    vec2 cell = abs(fract(coord - 0.5) - 0.5);
    float line = min(cell.x, cell.y);
    return 1.0 - smoothstep(0.0, thickness, line);
  }

  void main() {
    float distanceToCamera = distance(vWorld, cameraPosition);
    float fade = 1.0 - smoothstep(16.0, 98.0, distanceToCamera);
    float minor = gridLine(vWorld.xz, 0.25, 0.035) * 0.32;
    float major = gridLine(vWorld.xz, 0.05, 0.018) * 0.85;
    float sweep = smoothstep(0.92, 1.0, sin(vWorld.z * 0.09 - uTime * 0.7) * 0.5 + 0.5) * 0.22;

    float intensity = minor + major + sweep;
    vec3 color = uColor * intensity;
    float alpha = intensity * fade * uOpacity;
    if (alpha < 0.002) discard;
    gl_FragColor = vec4(color, alpha);
  }
`

/** Infinite technical floor drawn procedurally — no texture download. */
export function FloorGrid() {
  const material = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#00D4FF') },
      uOpacity: { value: 0.85 },
      uTime: { value: 0 },
    }),
    [],
  )

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -70]}>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial
          color="#05080E"
          metalness={0.55}
          roughness={0.62}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -70]}>
        <planeGeometry args={[420, 420]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
