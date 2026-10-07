import { useState } from 'react'
import { IconPill } from './IconPill'
import styles from './App.module.css'

const PILLS = [
  { id: 'home', label: 'Home', accent: 'rgba(0, 208, 255, 0.2)', color: '#00657c', iconColor: '#00a3cc' },
  { id: 'travel', label: 'Travel', accent: 'rgba(255, 119, 0, 0.2)', color: '#c85d00', iconColor: '#ff7700' },
  { id: 'farm', label: 'Farm', accent: 'rgba(0, 208, 69, 0.1)', color: '#185000', iconColor: '#1f9e00' },
  { id: 'cloudy', label: 'Cloudy', accent: 'rgba(89, 0, 255, 0.1)', color: '#2d0080', iconColor: '#5900ff' },
  { id: 'sunny', label: 'Sunny', accent: 'rgba(255, 234, 0, 0.2)', color: '#685f00', iconColor: '#d9a400' },
  { id: 'settings', label: 'Settings', accent: 'rgba(13, 0, 255, 0.1)', color: '#070081', iconColor: '#0d00ff' },
]

export default function App() {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <div className={styles.page}>
      <div className={styles.row}>
        {PILLS.map((pill) => (
          <IconPill
            key={pill.id}
            config={pill}
            selected={selectedId === pill.id}
            onSelect={() => setSelectedId((id) => (id === pill.id ? null : pill.id))}
          />
        ))}
      </div>
    </div>
  )
}
