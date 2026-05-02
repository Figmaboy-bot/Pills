import { IconPill } from './IconPill'
import styles from './App.module.css'

const PILLS = [
  {
    id: 'home',
    label: 'Home',
    iconIdle: 'https://www.figma.com/api/mcp/asset/c96a02a2-7faf-4729-9d5a-e814e50b69a5',
    iconActive: 'https://www.figma.com/api/mcp/asset/bf6fcdab-add1-4a55-891a-1b315e8a72f8',
    accent: 'rgba(0, 208, 255, 0.2)',
    color: '#00657c',
  },
  {
    id: 'travel',
    label: 'Travel',
    iconIdle: 'https://www.figma.com/api/mcp/asset/595d1e95-4222-4cb2-bbad-89872228e130',
    iconActive: 'https://www.figma.com/api/mcp/asset/0d5e0b89-98d3-4359-8457-8018cbfd8123',
    accent: 'rgba(255, 119, 0, 0.2)',
    color: '#c85d00',
    iconFilter: 'brightness(1.28)',
  },
  {
    id: 'farm',
    label: 'Farm',
    iconIdle: 'https://www.figma.com/api/mcp/asset/8d646173-204b-4b9f-807d-5dc7c8e7dff4',
    iconActive: 'https://www.figma.com/api/mcp/asset/875d6c69-2621-4bb0-b480-2515e6cfc51f',
    accent: 'rgba(0, 208, 69, 0.1)',
    color: '#185000',
  },
  {
    id: 'cloudy',
    label: 'Cloudy',
    iconIdle: 'https://www.figma.com/api/mcp/asset/5a609fc3-3a1f-4aeb-ad85-ff313e06f6bc',
    iconActive: 'https://www.figma.com/api/mcp/asset/d10eb047-8d96-4121-b0c1-805ce00a2196',
    accent: 'rgba(89, 0, 255, 0.1)',
    color: '#2d0080',
  },
  {
    id: 'sunny',
    label: 'Sunny',
    iconIdle: 'https://www.figma.com/api/mcp/asset/50d2a323-738e-43ff-b491-53747df30546',
    iconActive: 'https://www.figma.com/api/mcp/asset/0af11682-cf1e-4da3-8fb1-31bd6eaafe36',
    accent: 'rgba(255, 234, 0, 0.2)',
    color: '#685f00',
    iconFilter: 'brightness(0.7)',
  },
  {
    id: 'settings',
    label: 'Settings',
    iconIdle: 'https://www.figma.com/api/mcp/asset/99731908-61a7-4c32-aed7-c7034ff9fc2c',
    iconActive: 'https://www.figma.com/api/mcp/asset/2ca474ef-bb01-4a22-afc9-29dc8cc8e2c2',
    accent: 'rgba(13, 0, 255, 0.1)',
    color: '#070081',
  },
]

export default function App() {
  return (
    <div className={styles.page}>
      <div className={styles.row}>
        {PILLS.map((pill) => (
          <IconPill key={pill.id} config={pill} />
        ))}
      </div>
    </div>
  )
}
