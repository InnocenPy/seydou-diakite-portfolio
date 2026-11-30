import { useMemo } from 'react'
import * as THREE from 'three'
import { projects } from '../../config/projects.config'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { Glow } from './Glow'
import { ProjectMonolith } from './ProjectMonolith'

interface ProjectGalleryProps {
  materials: SceneMaterials
  simplified: boolean
}

/**
 * The gallery is derived from the project array: angles, spacing, height
 * offsets and orientation all recompute when a project is added or removed.
 */
export function ProjectGallery({ materials, simplified }: ProjectGalleryProps) {
  const layout = useMemo(() => {
    const count = projects.length
    return projects.map((project, index) => {
      const t = count > 1 ? index / (count - 1) : 0.5
      const angle = THREE.MathUtils.degToRad(-44 + t * 88)
      const radius = 6.6
      const x = 8.8 + Math.sin(angle) * radius
      const z = -52 + Math.cos(angle) * 2.6
      // The slabs stand on the platform, with a subtle staggered rhythm.
      const y = 2.28 + (index % 2 === 0 ? 0.06 : -0.04)
      const rotationY = Math.atan2(-1.8 - x, -30 - z)
      return {
        project,
        index,
        position: [x, y, z] as [number, number, number],
        rotationY,
      }
    })
  }, [])

  return (
    <group>
      <mesh position={[8.8, 0.04, -51.6]} material={materials.dark}>
        <cylinderGeometry args={[8.2, 8.55, 0.12, 96]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8.8, 0.12, -51.6]}>
        <ringGeometry args={[6.75, 6.79, 120]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.28}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Glow position={[8.8, 4, -56]} scale={24} opacity={0.14} />
      <Glow position={[8.8, 0.4, -51.6]} scale={16} opacity={0.1} />

      {layout.map(({ project, index, position, rotationY }) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          index={index}
          position={position}
          rotationY={rotationY}
          materials={materials}
          simplified={simplified}
        />
      ))}
    </group>
  )
}
