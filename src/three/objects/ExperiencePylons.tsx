import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { experience } from '../../data/experience'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { getGlowTexture } from '../materials/textures'
import { useUI } from '../../state/uiStore'
import { Glow } from './Glow'

interface ExperiencePylonsProps {
  materials: SceneMaterials
  simplified: boolean
}

const HEIGHTS = [6.8, 5.6, 4.7, 3.7, 2.9]
const SPACING = 2.45

function Pylon({
  height,
  x,
  z,
  hovered,
  current,
  materials,
}: {
  height: number
  x: number
  z: number
  hovered: boolean
  current: boolean
  materials: SceneMaterials
}) {
  const group = useRef<THREE.Group>(null)
  const glow = useRef<THREE.Sprite>(null)
  const glowTexture = getGlowTexture()

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    const dt = Math.min(delta, 0.05)
    const target = hovered ? 1.18 : 1
    const scale = node.scale.x + (target - node.scale.x) * (1 - Math.exp(-6 * dt))
    node.scale.set(scale, 1, scale)
    if (glow.current) {
      const pulse = current ? 0.34 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08 : 0.14
      const material = glow.current.material as THREE.SpriteMaterial
      material.opacity +=
        ((hovered ? 0.5 : pulse) - material.opacity) * (1 - Math.exp(-6 * dt))
    }
  })

  return (
    <group ref={group} position={[x, 0, z]}>
      <mesh position={[0, height / 2, 0]} material={materials.dark}>
        <boxGeometry args={[0.62, height, 0.62]} />
      </mesh>
      <mesh position={[0, height + 0.03, 0]} material={materials.cyan}>
        <boxGeometry args={[0.68, 0.06, 0.68]} />
      </mesh>
      <mesh position={[0, height / 2, 0.315]}>
        <planeGeometry args={[0.07, height * 0.74]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={current ? 0.9 : 0.32}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[0.62, 0.66, 48]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={current ? 0.5 : 0.22}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <sprite ref={glow} position={[0, height + 0.2, 0]} scale={[2.4, 2.4, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#00D4FF"
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </group>
  )
}

/** Five markers for five chapters; the tallest is the current role. */
export function ExperiencePylons({ materials, simplified }: ExperiencePylonsProps) {
  const hovered = useUI((state) => state.hoveredExperience)
  const span = (experience.length - 1) * SPACING

  return (
    <group position={[4.6, 0, -131]}>
      <mesh position={[0, 0.03, 0]} material={materials.dark}>
        <boxGeometry args={[span + 4.6, 0.08, 3.6]} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[span + 2.4, 0.015, 0.015]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.28}
          toneMapped={false}
        />
      </mesh>

      {experience.map((entry, index) => (
        <Pylon
          key={entry.id}
          height={HEIGHTS[index % HEIGHTS.length]}
          x={(index - (experience.length - 1) / 2) * SPACING}
          z={(index % 2 === 0 ? 1 : -1) * 0.35}
          hovered={hovered === entry.id}
          current={entry.current}
          materials={materials}
        />
      ))}

      <Glow position={[0, 3.4, -3]} scale={22} opacity={0.14} />
      {!simplified && <Glow position={[0, 0.3, 0]} scale={13} opacity={0.1} />}
    </group>
  )
}
