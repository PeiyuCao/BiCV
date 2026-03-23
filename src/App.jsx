import TopBar from './components/layout/TopBar'
import Workspace from './components/layout/Workspace'
import SyncToast from './components/ui/SyncToast'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.app}>
      <TopBar />
      <Workspace />
      <SyncToast />
    </div>
  )
}
