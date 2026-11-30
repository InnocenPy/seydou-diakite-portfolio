import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { Glow } from './Glow'

interface AboutCoreProps {
  materials: SceneMaterials
  simplified: boolean
}

/** A wireframe "system core": structure, orbit and signal. */
export function AboutCore({ materials, simplified }: AboutCoreProps) {
  const shell = useRef<THREE.Mesh>(null)
  const orbits = useRef<THREE.Group>(null)
  const satellites = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    if (shell.current) {
      shell.current.rotation.y += delta * 0.12
      shell.current.rotation.x = Math.sin(time * 0.2) * 0.12
    }
    if (orbits.current) {
      orbits.current.rotation.y += delta * 0.05
      orbits.current.rotation.z = Math.sin(time * 0.16) * 0.1
    }
    if (satellites.current) {
      satellites.current.rotation.y -= delta * 0.22
    }
  })

  return (
    <group position={[4.4, 0, -26]}>
      <mesh position={[0, 0.07, 0]} material={materials.dark}>
        <cylinderGeometry args={[3.6, 3.9, 0.14, 64]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.16, 0]}>
        <ringGeometry args={[2.9, 2.94, 96]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.35}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group position={[0, 3.6, 0]}>
        <mesh ref={shell} material={materials.wire}>
          <icosahedronGeometry args={[2.9, 1]} />
        </mesh>

        <mesh material={materials.metal}>
          <icosahedronGeometry args={[1.35, 0]} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.42, 0]} />
          <meshBasicMaterial
            color="#00D4FF"
            wireframe
            transparent
            opacity={0.45}
            toneMapped={false}
          />
        </mesh>

        <Glow position={[0, 0, 0]} scale={7.5} opacity={0.3} />

        <group ref={orbits}>
          <mesh rotation={[1.2, 0.2, 0]}>
            <torusGeometry args={[3.7, 0.012, 8, 160]} />
            <meshBasicMaterial
              color="#00D4FF"
              transparent
              opacity={0.5}
              toneMapped={false}
            />
          </mesh>
          {!simplified && (
            <>
              <mesh rotation={[0.7, -0.5, 0.4]}>
                <torusGeometry args={[4.4, 0.009, 8, 160]} />
                <meshBasicMaterial
                  color="#8995A7"
                  transparent
                  opacity={0.32}
                  toneMapped={false}
                />
              </mesh>
              <mesh rotation={[1.7, 0.6, -0.2]}>
                <torusGeometry args={[5.1, 0.008, 8, 160]} />
                <meshBasicMaterial
                  color="#7FE7FF"
                  transparent
                  opacity={0.2}
                  toneMapped={false}
                />
              </mesh>
            </>
          )}
        </group>

        <group ref={satellites}>
          {[
            [3.2, 0.9, 0.4],
            [-2.9, -1.1, 1.2],
            [0.6, 3.1, -0.8],
            [-1.4, -2.6, -1.6],
          ].map(([x, y, z], index) => (
            <Float
              key={`satellite-${index}`}
              speed={1.8}
              rotationIntensity={0.8}
              floatIntensity={1.2}
            >
              <mesh position={[x, y, z]} material={materials.metal}>
                <boxGeometry args={[0.24, 0.24, 0.24]} />
              </mesh>
            </Float>
          ))}
        </group>
      </group>

      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 3.6, 6]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.18}
          toneMapped={false}
        />
      </mesh>

      <Glow position={[0, 3.6, -2.4]} scale={18} opacity={0.26} />
      <Glow position={[0, 0.3, 0]} scale={10} opacity={0.14} />
    </group>
  )
}
