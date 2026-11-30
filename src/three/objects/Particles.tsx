import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getGlowTexture } from '../materials/textures'

interface ParticlesProps {
  count: number
}

/** Slow ambient dust. Density adapts to the device tier. */
export function Particles({ count }: ParticlesProps) {
  const group = useRef<THREE.Points>(null)
  const texture = getGlowTexture()

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * 90
      array[i * 3 + 1] = Math.random() * 26 + 0.4
      array[i * 3 + 2] = 30 - Math.random() * 230
    }
    return array
  }, [count])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.008
    group.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.11) * 0.6
  })

  return (
    <points ref={group} position={[0, 4, -70]} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        color="#9BE9FF"
        size={0.13}
        sizeAttenuation
        transparent
        opacity={0.5}
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}
