import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

export interface SceneMaterials {
  dark: THREE.MeshStandardMaterial
  metal: THREE.MeshStandardMaterial
  silver: THREE.MeshStandardMaterial
  cyan: THREE.MeshStandardMaterial
  cyanBasic: THREE.MeshBasicMaterial
  glass: THREE.MeshBasicMaterial
  wire: THREE.MeshBasicMaterial
  wireSoft: THREE.MeshBasicMaterial
}

function createSceneMaterials(): SceneMaterials {
  return {
    dark: new THREE.MeshStandardMaterial({
      color: '#0B111C',
      metalness: 0.82,
      roughness: 0.4,
    }),
    metal: new THREE.MeshStandardMaterial({
      color: '#182335',
      metalness: 0.95,
      roughness: 0.26,
    }),
    silver: new THREE.MeshStandardMaterial({
      color: '#8995A7',
      metalness: 1,
      roughness: 0.22,
    }),
    cyan: new THREE.MeshStandardMaterial({
      color: '#00D4FF',
      emissive: '#00D4FF',
      emissiveIntensity: 1.8,
      metalness: 0.35,
      roughness: 0.25,
    }),
    cyanBasic: new THREE.MeshBasicMaterial({
      color: '#00D4FF',
      toneMapped: false,
    }),
    glass: new THREE.MeshBasicMaterial({
      color: '#00D4FF',
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    wire: new THREE.MeshBasicMaterial({
      color: '#00D4FF',
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      toneMapped: false,
    }),
    wireSoft: new THREE.MeshBasicMaterial({
      color: '#8995A7',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
      toneMapped: false,
    }),
  }
}

function disposeSceneMaterials(materials: SceneMaterials): void {
  for (const material of Object.values(materials)) material.dispose()
}

let consumers = 0

/**
 * Materials shared across the whole scene. Disposal is deferred so React 18
 * StrictMode's mount/unmount rehearsal never disposes live materials.
 */
export function useSceneMaterials(): SceneMaterials {
  const materials = useMemo(createSceneMaterials, [])

  useEffect(() => {
    consumers += 1
    return () => {
      consumers -= 1
      if (consumers === 0) {
        window.setTimeout(() => {
          if (consumers === 0) disposeSceneMaterials(materials)
        }, 0)
      }
    }
  }, [materials])

  return materials
}
