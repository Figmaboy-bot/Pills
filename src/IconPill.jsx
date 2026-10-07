import { useState } from 'react'
import { ICONS } from './icons'
import styles from './IconPill.module.css'

export function IconPill({ config, selected, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const active = hovered || focused || selected

  return (
    <button
      type="button"
      className={styles.pill}
      data-active={active || undefined}
      data-icon={config.id}
      aria-pressed={selected}
      onClick={onSelect}
      // Mouse only: touch fires enter/leave on tap, which would leave pills stuck open.
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      style={{
        '--accent': config.accent,
        '--text-color': config.color,
        '--icon-color': config.iconColor,
      }}
    >
      <span className={styles.accent} />

      <span className={styles.iconWrap}>{ICONS[config.id]}</span>

      <span className={styles.labelTrack}>
        <span className={styles.labelClip}>
          <span className={styles.label}>{config.label}</span>
        </span>
      </span>
    </button>
  )
}
