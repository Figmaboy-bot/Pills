import { useState } from 'react'
import styles from './IconPill.module.css'

export function IconPill({ config }) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      className={`${styles.pill} ${hovered ? styles.pillActive : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--accent': config.accent, '--text-color': config.color }}
    >
      <span className={styles.accentBar} style={{ width: hovered ? '100%' : '0px' }} />

      <span className={styles.iconWrap}>
        <img src={config.iconIdle}   alt="" className={styles.icon} style={{ opacity: hovered ? 0 : 1 }} />
        <img src={config.iconActive} alt="" className={`${styles.icon} ${styles.iconTop}`} style={{ opacity: hovered ? 1 : 0, filter: config.iconFilter }} />
      </span>

      <span className={`${styles.label} ${hovered ? styles.labelVisible : ''}`}>
        {config.label}
      </span>
    </button>
  )
}
