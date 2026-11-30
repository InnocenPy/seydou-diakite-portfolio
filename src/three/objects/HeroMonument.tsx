import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { Glow } from './Glow'

interface HeroMonumentProps {
  materials: SceneMaterials
  simplified: boolean
}

const SHARDS: Array<[number, number, number, number]> = [
  [-4.8, 2.4, 1.6, 0.26],
  [5.2, 6.6, 0.9, 0.34],
  [-3.4, 7.8, -1.4, 0.2],
  [4.4, 1.6, -1.8, 0.24],
  [0.8, 10.9, 0.6, 0.18],
  [-5.6, 5.2, -2.2, 0.3],
]

/** The "gateway": a monumental arch, rings and floating fragments. */
export function HeroMonument({ materials, simplified }: HeroMonumentProps) {
  const rings = useRef<THREE.Group>(null)
  const innerRing = useRef<THREE.Mesh>(null)
  const core = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    if (rings.current) {
      rings.current.rotation.y += delta * 0.06
      rings.current.rotation.z = Math.sin(time * 0.14) * 0.08
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.14
    }
    if (core.current) {
      core.current.rotation.y += delta * 0.35
      core.current.position.y = 4.7 + Math.sin(time * 0.6) * 0.12
    }
  })

  return (
    <group position={[3.6, 0, -2]}>
      <mesh position={[0, 0.08, 0]} material={materials.metal}>
        <cylinderGeometry args={[4.5, 4.9, 0.16, 64]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.18, 0]}>
        <ringGeometry args={[3.7, 3.74, 96]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.5}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[-2.5, 4.7, 0]} material={materials.metal}>
        <boxGeometry args={[0.62, 9.4, 0.62]} />
      </mesh>
      <mesh position={[2.5, 4.7, 0]} material={materials.metal}>
        <boxGeometry args={[0.62, 9.4, 0.62]} />
      </mesh>
      <mesh position={[0, 9.4, 0]} material={materials.metal}>
        <boxGeometry args={[5.62, 0.62, 0.62]} />
      </mesh>

      <mesh position={[0, 4.7, 0]} material={materials.glass}>
        <planeGeometry args={[4.38, 8.78]} />
      </mesh>

      <mesh position={[-2.5, 4.7, 0.32]}>
        <planeGeometry args={[0.055, 7.8]} />
        <meshBasicMaterial
          color="#7FE7FF"
          transparent
          opacity={0.9}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[2.5, 4.7, 0.32]}>
        <planeGeometry args={[0.055, 7.8]} />
        <meshBasicMaterial
          color="#7FE7FF"
          transparent
          opacity={0.55}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 9.07, 0.32]}>
        <boxGeometry args={[4.9, 0.025, 0.025]} />
        <meshBasicMaterial color="#00D4FF" toneMapped={false} />
      </mesh>

      <mesh ref={core} position={[0, 4.7, 0.12]} material={materials.silver}>
        <octahedronGeometry args={[0.42, 0]} />
      </mesh>
      <Glow position={[0, 4.7, 0.1]} scale={5} opacity={0.35} />

      <group ref={rings} position={[0, 4.7, -0.4]}>
        <mesh rotation={[1.15, 0.2, 0]}>
          <torusGeometry args={[4.8, 0.012, 8, 160]} />
          <meshBasicMaterial
            color="#00D4FF"
            transparent
            opacity={0.55}
            toneMapped={false}
          />
        </mesh>
        {!simplified && (
          <>
            <mesh rotation={[1.45, -0.4, 0.3]}>
              <torusGeometry args={[5.9, 0.01, 8, 160]} />
              <meshBasicMaterial
                color="#8995A7"
                transparent
                opacity={0.35}
                toneMapped={false}
              />
            </mesh>
            <mesh ref={innerRing} rotation={[0.72, 0.5, 0]}>
              <torusGeometry args={[6.9, 0.008, 8, 160]} />
              <meshBasicMaterial
                color="#7FE7FF"
                transparent
                opacity={0.22}
                toneMapped={false}
              />
            </mesh>
          </>
        )}
      </group>

      {(simplified ? SHARDS.slice(0, 3) : SHARDS).map(([x, y, z, size], index) => (
        <Float
          key={`shard-${index}`}
          speed={1.4}
          rotationIntensity={1.1}
          floatIntensity={1.4}
        >
          <mesh position={[x, y, z]} material={materials.metal}>
            <boxGeometry args={[size, size * 2.6, size]} />
          </mesh>
        </Float>
      ))}

      <Glow position={[0, 4.6, -3]} scale={22} opacity={0.3} />
      <Glow position={[0, 0.4, 0]} scale={13} opacity={0.16} />
    </group>
  )
}
