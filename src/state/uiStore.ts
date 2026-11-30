import { useSyncExternalStore } from 'react'
import type { SectionId } from '../types'

interface UIState {
  activeSection: SectionId
  hoveredProject: string | null
  activeProject: string | null
  hoveredSkill: string | null
  hoveredExperience: string | null
  audioEnabled: boolean
  sceneReady: boolean
  webgl: boolean
}

let state: UIState = {
  activeSection: 'hero',
  hoveredProject: null,
  activeProject: null,
  hoveredSkill: null,
  hoveredExperience: null,
  audioEnabled: false,
  sceneReady: false,
  webgl: true,
}

const listeners = new Set<() => void>()

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getUI(): UIState {
  return state
}

export function setUI(patch: Partial<UIState>): void {
  let changed = false
  for (const key of Object.keys(patch) as (keyof UIState)[]) {
    if (!Object.is(state[key], patch[key])) {
      changed = true
      break
    }
  }
  if (!changed) return
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

export function useUI<T>(selector: (snapshot: UIState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  )
}

export function openProject(id: string): void {
  setUI({ activeProject: id, hoveredProject: null })
}

export function closeProject(): void {
  setUI({ activeProject: null })
}
