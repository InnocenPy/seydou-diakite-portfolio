import { useUI } from '../../state/uiStore'
import { isAudioSupported, playBlip, toggleAudio } from '../../services/audio'

interface SoundToggleProps {
  compact?: boolean
}

export function SoundToggle({ compact = false }: SoundToggleProps) {
  const enabled = useUI((state) => state.audioEnabled)
  const supported = isAudioSupported()

  const handleClick = async () => {
    if (!supported) return
    if (enabled) {
      toggleAudio()
      return
    }
    await toggleAudio()
    playBlip(560, 0.14, 0.03)
  }

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
      disabled={!supported}
      title={supported ? undefined : 'Audio is not supported in this browser'}
      className={`group inline-flex items-center gap-2.5 rounded-full border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] transition ${
        enabled
          ? 'border-cyan/50 text-cyan'
          : 'border-white/10 text-silver hover:border-white/25 hover:text-paper'
      } ${supported ? '' : 'cursor-not-allowed opacity-40'}`}
    >
      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`block w-[2px] rounded-full ${enabled ? 'animate-sound-bar bg-cyan' : 'bg-silver/60'}`}
            style={{
              height: `${[6, 12, 9, 4][bar]}px`,
              animationDelay: `${bar * 120}ms`,
            }}
          />
        ))}
      </span>
      {!compact && <span>{enabled ? 'Sound on' : 'Sound off'}</span>}
    </button>
  )
}
