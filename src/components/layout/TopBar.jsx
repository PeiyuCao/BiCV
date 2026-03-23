import { getUIText } from '../../content/uiText'
import styles from './TopBar.module.css'

export default function TopBar() {
  const zhText = getUIText('zh')

  return (
    <header className={styles.topbar}>
      <div className={styles.logo}>
        BiCV
        <span className={styles.zhLabel}>{zhText.topBar.logoSubtitle}</span>
      </div>

      <div className={styles.hint}>
        <span className={styles.dot} />
        {zhText.topBar.hint}
      </div>

      <div className={styles.spacer} />

      <div className={styles.actions}>
        <button className={styles.btnPrimary}>{zhText.topBar.saveDraft}</button>
      </div>
    </header>
  )
}
