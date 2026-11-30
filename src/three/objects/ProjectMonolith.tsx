import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import type { Project } from '../../types'
import type { SceneMaterials } from '../materials/useSceneMaterials'
import { useProjectTexture } from '../materials/useProjectTexture'
import { getUI, openProject, setUI, useUI } from '../../state/uiStore'
import { playBlip } from '../../services/audio'
import { Glow } from './Glow'

const WIDTH = 3.15
const HEIGHT = 4.55
const DEPTH = 0.26

interface ProjectMonolithProps {
  project: Project
  index: number
  position: [number, number, number]
  rotationY: number
  materials: SceneMaterials
  simplified: boolean
}

/** A project as a physical display slab: procedural screen, glowing frame. */
export function ProjectMonolith({
  project,
  index,
  position,
  rotationY,
  materials,
  simplified,
}: ProjectMonolithProps) {
  const group = useRef<THREE.Group>(null)
  const alive = useRef(false)
  const texture = useProjectTexture(project)
  const [pointerHover, setPointerHover] = useState(false)
  const hovered = useUI((state) => state.hoveredProject === project.id)
  const active = hovered || pointerHover

  const frameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: project.accent,
        emissive: new THREE.Color(project.accent),
        emissiveIntensity: 1.25,
        metalness: 0.35,
        roughness: 0.28,
      }),
    [project.accent],
  )

  // StrictMode's mount/unmount rehearsal must not dispose live materials.
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      window.setTimeout(() => {
        if (!alive.current) frameMaterial.dispose()
      }, 0)
    }
  }, [frameMaterial])

  useEffect(
    () => () => {
      document.body.style.cursor = ''
      if (getUI().hoveredProject === project.id) {
        setUI({ hoveredProject: null })
      }
    },
    [project.id],
  )

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    const dt = Math.min(delta, 0.05)
    const baseY = position[1]
    const bob = simplified
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.6 + index * 1.3) * 0.05
    const targetY = baseY + (active ? 0.18 : 0) + bob
    node.position.y += (targetY - node.position.y) * (1 - Math.exp(-6 * dt))

    const targetScale = active ? 1.045 : 1
    const scale = node.scale.x + (targetScale - node.scale.x) * (1 - Math.exp(-8 * dt))
    node.scale.setScalar(scale)

    const targetEmissive = active ? 3.2 : 1.25
    frameMaterial.emissiveIntensity +=
      (targetEmissive - frameMaterial.emissiveIntensity) * (1 - Math.exp(-7 * dt))
  })

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setPointerHover(true)
    setUI({ hoveredProject: project.id })
    document.body.style.cursor = 'pointer'
  }

  const handleOut = () => {
    setPointerHover(false)
    setUI({ hoveredProject: null })
    document.body.style.cursor = ''
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    setPointerHover(false)
    document.body.style.cursor = ''
    playBlip(680, 0.09, 0.04)
    openProject(project.id)
  }

  return (
    <group
      ref={group}
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      <mesh material={materials.dark}>
        <boxGeometry args={[WIDTH, HEIGHT, DEPTH]} />
      </mesh>

      <mesh position={[0, 0, DEPTH / 2 + 0.006]}>
        <planeGeometry args={[WIDTH - 0.28, HEIGHT - 0.28]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      <mesh position={[0, HEIGHT / 2, DEPTH / 2 + 0.01]} material={frameMaterial}>
        <boxGeometry args={[WIDTH + 0.05, 0.045, 0.05]} />
      </mesh>
      <mesh position={[0, -HEIGHT / 2, DEPTH / 2 + 0.01]} material={frameMaterial}>
        <boxGeometry args={[WIDTH + 0.05, 0.045, 0.05]} />
      </mesh>
      <mesh position={[-WIDTH / 2, 0, DEPTH / 2 + 0.01]} material={frameMaterial}>
        <boxGeometry args={[0.045, HEIGHT, 0.05]} />
      </mesh>
      <mesh position={[WIDTH / 2, 0, DEPTH / 2 + 0.01]} material={frameMaterial}>
        <boxGeometry args={[0.045, HEIGHT, 0.05]} />
      </mesh>

      <mesh position={[0, -HEIGHT / 2 - 0.05, 0]} material={materials.metal}>
        <boxGeometry args={[WIDTH + 0.36, 0.08, DEPTH + 0.34]} />
      </mesh>
      <mesh position={[0, -HEIGHT / 2 - 0.1, DEPTH / 2]}>
        <boxGeometry args={[WIDTH, 0.02, 0.02]} />
        <meshBasicMaterial
          color={project.accent}
          transparent
          opacity={0.8}
          toneMapped={false}
        />
      </mesh>

      {!simplified && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -HEIGHT / 2 - 0.11, 0]}
        >
          <ringGeometry args={[1.55, 1.59, 72]} />
          <meshBasicMaterial
            color={project.accent}
            transparent
            opacity={0.3}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <Glow
        position={[0, 0, -0.9]}
        scale={active ? 8 : 6.4}
        color={project.accent}
        opacity={active ? 0.45 : 0.2}
      />
    </group>
  )
}
