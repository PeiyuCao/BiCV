import { useResumeStore } from '../../store/resumeStore'
import { getUIText } from '../../content/uiText'
import styles from './ProfileBlock.module.css'

export default function ProfileBlock({ lang }) {
  const profile = useResumeStore((s) => s.profile[lang])
  const updateProfile = useResumeStore((s) => s.updateProfile)
  const isZh = lang === 'zh'
  const text = getUIText(lang)

  return (
    <div className={`${styles.block} ${isZh ? styles.zh : styles.en}`}>
      <input
        className={`${styles.name} ${isZh ? styles.nameZh : styles.nameEn}`}
        value={profile.name}
        placeholder={text.profile.name}
        onChange={(e) => updateProfile(lang, 'name', e.target.value)}
      />
      <input
        className={styles.tagline}
        value={profile.tagline}
        placeholder={text.profile.tagline}
        onChange={(e) => updateProfile(lang, 'tagline', e.target.value)}
      />
      <div className={styles.contacts}>
        <input
          className={styles.chip}
          value={profile.email}
          placeholder={text.profile.email}
          onChange={(e) => updateProfile(lang, 'email', e.target.value)}
        />
        <input
          className={styles.chip}
          value={profile.phone}
          placeholder={text.profile.phone}
          onChange={(e) => updateProfile(lang, 'phone', e.target.value)}
        />
        <input
          className={styles.chip}
          value={profile.link}
          placeholder={text.profile.link}
          onChange={(e) => updateProfile(lang, 'link', e.target.value)}
        />
      </div>
    </div>
  )
}
