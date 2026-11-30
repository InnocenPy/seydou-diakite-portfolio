import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { skillCategories } from '../../data/skills'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { useUI } from '../../state/uiStore'
import { Glow } from './Glow'

interface StackFieldProps {
  materials: SceneMaterials
  simplified: boolean
}

const NODE_LAYOUT: Array<[number, number, number]> = [
  [-3.8, 2.3, 0.8],
  [-1.3, 4.1, -0.7],
  [1.5, 2.7, 1.1],
  [3.7, 4.3, -0.9],
  [-2.5, 1.3, -1.7],
  [2.3, 1.5, 1.9],
]

const NODE_SIZES = [1.5, 1.25, 1.35, 1.15, 1.2, 1.4]

function StackNode({
  position,
  size,
  hovered,
  index,
  materials,
}: {
  position: [number, number, number]
  size: number
  hovered: boolean
  index: number
  materials: SceneMaterials
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    const dt = Math.min(delta, 0.05)
    const target = hovered ? 1.22 : 1
    const scale = node.scale.x + (target - node.scale.x) * (1 - Math.exp(-7 * dt))
    node.scale.setScalar(scale)
    node.rotation.y += dt * (hovered ? 0.9 : 0.25)
    node.rotation.x = Math.sin(state.clock.elapsedTime * 0.4 + index) * 0.16
  })

  return (
    <group ref={group} position={position}>
      <mesh material={materials.wire}>
        <boxGeometry args={[size, size, size]} />
      </mesh>
      <mesh material={materials.metal}>
        <boxGeometry args={[size * 0.42, size * 0.42, size * 0.42]} />
      </mesh>
      <mesh>
        <boxGeometry args={[size * 0.44, size * 0.44, size * 0.44]} />
        <meshBasicMaterial
          color="#00D4FF"
          wireframe
          transparent
          opacity={hovered ? 0.9 : 0.35}
          toneMapped={false}
        />
      </mesh>
      <Glow
        position={[0, 0, 0]}
        scale={hovered ? 4.2 : 2.6}
        opacity={hovered ? 0.5 : 0.18}
      />
    </group>
  )
}

/** A constellation of technical clusters, linked to the DOM categories. */
export function StackField({ materials, simplified }: StackFieldProps) {
  const hoveredSkill = useUI((state) => state.hoveredSkill)
  const constellation = useRef<THREE.Group>(null)
  const halo = useRef<THREE.Mesh>(null)

  const connections = useMemo(() => {
    const points: number[] = []
    const center = new THREE.Vector3(0, 2.9, 0)
    NODE_LAYOUT.forEach((position) => {
      points.push(center.x, center.y, center.z, ...position)
    })
    for (let index = 0; index < NODE_LAYOUT.length - 1; index += 1) {
      points.push(...NODE_LAYOUT[index], ...NODE_LAYOUT[index + 1])
    }
    return new Float32Array(points)
  }, [])

  useFrame((state, delta) => {
    if (constellation.current) {
      constellation.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.16
      constellation.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.22) * 0.12
    }
    if (halo.current) {
      halo.current.rotation.z += delta * 0.03
    }
  })

  return (
    <group position={[4.2, 0, -96]}>
      <mesh position={[0, 0.04, 0]} material={materials.dark}>
        <cylinderGeometry args={[5.4, 5.7, 0.1, 80]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <ringGeometry args={[4.4, 4.44, 96]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.24}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={halo} position={[0, 2.9, 0]} rotation={[1.05, 0.2, 0]}>
        <torusGeometry args={[6.5, 0.01, 8, 160]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.22}
          toneMapped={false}
        />
      </mesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.14}
          toneMapped={false}
        />
      </lineSegments>

      <group ref={constellation}>
        {skillCategories.map((category, index) => (
          <StackNode
            key={category.id}
            position={NODE_LAYOUT[index % NODE_LAYOUT.length]}
            size={NODE_SIZES[index % NODE_SIZES.length]}
            hovered={hoveredSkill === category.id}
            index={index}
            materials={materials}
          />
        ))}
      </group>

      <Glow position={[0, 3, -2.6]} scale={20} opacity={0.18} />
      {!simplified && <Glow position={[0, 0.3, 0]} scale={12} opacity={0.12} />}
    </group>
  )
}
