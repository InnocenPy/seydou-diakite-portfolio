import * as THREE from 'three'
import { getGlowTexture } from '../materials/textures'

interface GlowProps {
  position: [number, number, number]
  scale?: number
  color?: string
  opacity?: number
}

/** Additive halo sprite — cheap fake bloom without a post-processing pass. */
export function Glow({
  position,
  scale = 10,
  color = '#00D4FF',
  opacity = 0.4,
}: GlowProps) {
  const texture = getGlowTexture()
  return (
    <sprite position={position} scale={[scale, scale, 1]} renderOrder={2}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        depthTest
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  )
}
