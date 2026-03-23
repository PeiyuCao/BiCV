import { useEffect } from 'react'
import { useResumeStore } from '../../store/resumeStore'
import styles from './SyncToast.module.css'

export default function SyncToast() {
  const syncMsg = useResumeStore((s) => s.syncMsg)
  const clearSync = useResumeStore((s) => s.clearSync)

  useEffect(() => {
    if (!syncMsg) return
    const t = setTimeout(clearSync, 2400)
    return () => clearTimeout(t)
  }, [syncMsg, clearSync])

  return (
    <div className={`${styles.toast} ${syncMsg ? styles.show : ''}`}>
      <span className={styles.dot} />
      {syncMsg}
    </div>
  )
}
