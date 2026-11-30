import { Canvas } from '@react-three/fiber'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { setUI } from '../../state/uiStore'
import { CameraRig } from '../controllers/CameraRig'
import { AboutCore } from '../objects/AboutCore'
import { ContactPortal } from '../objects/ContactPortal'
import { ExperiencePylons } from '../objects/ExperiencePylons'
import { FloorGrid } from '../objects/FloorGrid'
import { HeroMonument } from '../objects/HeroMonument'
import { Lights } from '../objects/Lights'
import { Particles } from '../objects/Particles'
import { ProjectGallery } from '../objects/ProjectGallery'
import { StackField } from '../objects/StackField'
import { useSceneMaterials } from '../materials/useSceneMaterials'

function World({ simplified }: { simplified: boolean }) {
  const materials = useSceneMaterials()

  return (
    <>
      <Lights />
      <FloorGrid />
      <Particles count={simplified ? 420 : 1400} />
      <HeroMonument materials={materials} simplified={simplified} />
      <AboutCore materials={materials} simplified={simplified} />
      <ProjectGallery materials={materials} simplified={simplified} />
      <StackField materials={materials} simplified={simplified} />
      <ExperiencePylons materials={materials} simplified={simplified} />
      <ContactPortal materials={materials} simplified={simplified} />
    </>
  )
}

/**
 * The WebGL layer. It is lazy-loaded by SceneLayer so the editorial content
 * paints first, and every visual has a DOM equivalent.
 */
export default function Experience() {
  const mobile = useMediaQuery('(max-width: 767px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const simplified = mobile || reducedMotion

  return (
    <Canvas
      dpr={simplified ? [1, 1.5] : [1, 2]}
      resize={{ scroll: false }}
      gl={{
        antialias: true,
        alpha: false,
        stencil: false,
        powerPreference: 'high-performance',
      }}
      camera={{
        fov: mobile ? 58 : 46,
        near: 0.1,
        far: 300,
        position: [0, 2.7, 15.5],
      }}
      onCreated={({ gl }) => {
        gl.setClearColor('#080B12')
        gl.toneMappingExposure = 1.06
        setUI({ sceneReady: true })
      }}
      onPointerMissed={() => {
        setUI({ hoveredProject: null })
        document.body.style.cursor = ''
      }}
    >
      <color attach="background" args={['#080B12']} />
      <fog attach="fog" args={['#080B12', 30, 150]} />
      <CameraRig />
      <World simplified={simplified} />
    </Canvas>
  )
}
