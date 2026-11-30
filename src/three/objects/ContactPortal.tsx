import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { Glow } from './Glow'

interface ContactPortalProps {
  materials: SceneMaterials
  simplified: boolean
}

/** The final gateway: a slowly breathing portal at the end of the corridor. */
export function ContactPortal({ materials, simplified }: ContactPortalProps) {
  const ring = useRef<THREE.Group>(null)
  const orbit = useRef<THREE.Group>(null)
  const membrane = useRef<THREE.Group>(null)

  const dots = useMemo(() => {
    const count = simplified ? 10 : 20
    return Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2
      return [Math.cos(angle) * 5.3, Math.sin(angle) * 5.3] as const
    })
  }, [simplified])

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    if (ring.current) ring.current.rotation.z += delta * 0.05
    if (orbit.current) orbit.current.rotation.z -= delta * 0.16
    if (membrane.current) {
      const scale = 1 + Math.sin(time * 0.7) * 0.008
      membrane.current.scale.setScalar(scale)
    }
  })

  return (
    <group position={[0, 0, -166]}>
      <mesh position={[0, 0.04, 0]} material={materials.dark}>
        <cylinderGeometry args={[9.4, 9.8, 0.12, 96]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
        <ringGeometry args={[6.2, 6.25, 120]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.35}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group ref={membrane} position={[0, 4.9, 0]}>
        <mesh material={materials.glass}>
          <circleGeometry args={[5.15, 72]} />
        </mesh>
        <mesh>
          <circleGeometry args={[5.15, 72]} />
          <meshBasicMaterial
            color="#00D4FF"
            transparent
            opacity={0.035}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.035, 9.4]} />
          <meshBasicMaterial
            color="#B9F2FF"
            transparent
            opacity={0.4}
            toneMapped={false}
          />
        </mesh>
      </group>

      <group ref={ring} position={[0, 4.9, 0]}>
        <mesh material={materials.cyan}>
          <torusGeometry args={[5.3, 0.1, 16, 180]} />
        </mesh>
        <mesh>
          <torusGeometry args={[5.62, 0.014, 8, 180]} />
          <meshBasicMaterial
            color="#7FE7FF"
            transparent
            opacity={0.5}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[6.3, 0.01, 8, 180]} />
          <meshBasicMaterial
            color="#8995A7"
            transparent
            opacity={0.28}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[4.12, 0.016, 8, 160]} />
          <meshBasicMaterial
            color="#8995A7"
            transparent
            opacity={0.6}
            toneMapped={false}
          />
        </mesh>
      </group>

      <group ref={orbit} position={[0, 4.9, 0]}>
        {dots.map(([x, y], index) => (
          <mesh key={`dot-${index}`} position={[x, y, 0]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#7FE7FF" toneMapped={false} />
          </mesh>
        ))}
      </group>

      <mesh position={[-7.6, 3.9, 0.3]} material={materials.metal}>
        <boxGeometry args={[0.5, 7.8, 0.5]} />
      </mesh>
      <mesh position={[7.6, 3.9, 0.3]} material={materials.metal}>
        <boxGeometry args={[0.5, 7.8, 0.5]} />
      </mesh>
      <mesh position={[-7.6, 3.9, 0.56]}>
        <planeGeometry args={[0.05, 6.4]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.55}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[7.6, 3.9, 0.56]}>
        <planeGeometry args={[0.05, 6.4]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.55}
          toneMapped={false}
        />
      </mesh>

      <Glow position={[0, 4.9, -3]} scale={26} opacity={0.38} />
      <Glow position={[0, 0.5, 0]} scale={20} opacity={0.16} />
    </group>
  )
}
