import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { portfolio } from '../../config/portfolio.config'
import { scrollState } from './scroll'

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

/**
 * Camera rig: samples two Catmull-Rom curves (position + look target) from a
 * smoothed scroll station, then adds a small pointer parallax. The DOM handles
 * scrolling; this only reads the shared snapshot inside the render loop.
 */
export function CameraRig() {
  const camera = useThree((state) => state.camera)
  const width = useThree((state) => state.size.width)

  const curves = useMemo(() => {
    const positions = portfolio.stations.map(
      (station) => new THREE.Vector3(...station.position),
    )
    const targets = portfolio.stations.map(
      (station) => new THREE.Vector3(...station.target),
    )
    return {
      position: new THREE.CatmullRomCurve3(positions, false, 'centripetal'),
      target: new THREE.CatmullRomCurve3(targets, false, 'centripetal'),
    }
  }, [])

  const scratch = useMemo(
    () => ({
      position: new THREE.Vector3(),
      target: new THREE.Vector3(),
      look: new THREE.Vector3(),
    }),
    [],
  )

  const mobile = width < 768

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    camera.fov = mobile ? 58 : 46
    camera.near = 0.1
    camera.far = 300
    camera.updateProjectionMatrix()
  }, [camera, mobile])

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      scrollState.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      scrollState.pointerY = (event.clientY / window.innerHeight) * 2 - 1
    }
    const onPointerLeave = () => {
      scrollState.pointerX = 0
      scrollState.pointerY = 0
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const reduced = scrollState.reduced

    if (reduced) {
      scrollState.current = scrollState.target
      scrollState.smoothPointerX = 0
      scrollState.smoothPointerY = 0
    } else {
      const damp = 1 - Math.exp(-4.2 * dt)
      scrollState.current += (scrollState.target - scrollState.current) * damp
      if (Math.abs(scrollState.target - scrollState.current) < 0.0002) {
        scrollState.current = scrollState.target
      }

      const pointerDamp = 1 - Math.exp(-2.4 * dt)
      scrollState.smoothPointerX +=
        (scrollState.pointerX - scrollState.smoothPointerX) * pointerDamp
      scrollState.smoothPointerY +=
        (scrollState.pointerY - scrollState.smoothPointerY) * pointerDamp
    }

    const max = Math.max(1, portfolio.stations.length - 1)
    const progress = clamp(scrollState.current / max, 0, 1)
    curves.position.getPoint(progress, scratch.position)
    curves.target.getPoint(progress, scratch.target)

    const amplitude = mobile ? 0.16 : 0.55
    const drift = reduced
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.28) * 0.045

    camera.position.set(
      scratch.position.x + scrollState.smoothPointerX * amplitude,
      scratch.position.y -
        scrollState.smoothPointerY * amplitude * 0.45 +
        drift,
      scratch.position.z,
    )

    scratch.look.set(
      scratch.target.x + scrollState.smoothPointerX * amplitude * 1.6,
      scratch.target.y - scrollState.smoothPointerY * amplitude * 0.8,
      scratch.target.z,
    )
    camera.lookAt(scratch.look)
  })

  return null
}
