import { useEffect, useMemo, useState } from 'react'
import type { Texture } from 'three'
import type { Project } from '../../types'
import { createProjectTexture } from './textures'

/**
 * Project textures are regenerated once webfonts are ready. A tiny reference
 * registry keeps StrictMode's mount/unmount rehearsal from disposing a texture
 * that is still in use, while releasing the previous generation immediately.
 */
const references = new Map<Texture, number>()

function retain(texture: Texture): void {
  references.set(texture, (references.get(texture) ?? 0) + 1)
}

function release(texture: Texture): void {
  references.set(texture, (references.get(texture) ?? 1) - 1)
  window.setTimeout(() => {
    if ((references.get(texture) ?? 0) > 0) return
    references.delete(texture)
    texture.dispose()
  }, 0)
}

export function useProjectTexture(project: Project): Texture {
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    let mounted = true
    if (typeof document !== 'undefined' && document.fonts) {
      void document.fonts.ready.then(() => {
        if (mounted) setFontsReady(true)
      })
    }
    return () => {
      mounted = false
    }
  }, [])

  const texture = useMemo(
    () => createProjectTexture(project),
    // `fontsReady` intentionally refreshes the panel once fonts are loaded.
    [project, fontsReady],
  )

  useEffect(() => {
    retain(texture)
    return () => release(texture)
  }, [texture])

  return texture
}
