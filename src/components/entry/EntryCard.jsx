import { useRef, useEffect } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useResumeStore } from '../../store/resumeStore'
import { getUIText } from '../../content/uiText'
import styles from './EntryCard.module.css'

export default function EntryCard({ entry, lang, modId }) {
  const updateEntryField = useResumeStore((s) => s.updateEntryField)
  const removeEntry = useResumeStore((s) => s.removeEntry)
  const isZh = lang === 'zh'
  const text = getUIText(lang)
  const d = entry[lang]

  const isEmpty = !d.title && !d.subtitle && !d.desc

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: entry.id })

  const cardStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const descRef = useRef(null)
  useEffect(() => {
    if (descRef.current) {
      descRef.current.style.height = 'auto'
      descRef.current.style.height = `${descRef.current.scrollHeight}px`
    }
  }, [d.desc])

  return (
    <div
      ref={setNodeRef}
      style={cardStyle}
      className={`
        ${styles.card}
        ${isEmpty ? styles.placeholder : ''}
        ${isDragging ? styles.dragging : ''}
        ${isZh ? styles.zh : styles.en}
      `}
    >
      {isEmpty && <div className={styles.badge}>{text.entry.emptyBadge}</div>}

      <button
        className={styles.handle}
        {...attributes}
        {...listeners}
        title={text.entry.drag}
      >
        <DragLineIcon />
      </button>

      <div className={styles.body}>
        <div className={styles.row}>
          <input
            className={`${styles.title} ${isZh ? styles.fontZh : ''}`}
            value={d.title}
            placeholder={text.entry.titlePlaceholder}
            onChange={(e) => updateEntryField(entry.id, lang, 'title', e.target.value)}
          />

          <label className={styles.dateField}>
            <span className={styles.dateIcon} aria-hidden="true">
              <CalendarIcon />
            </span>
            <span className={styles.dateLabel}>{text.entry.dateLabel}</span>
            <input
              className={styles.date}
              value={d.date}
              placeholder={text.entry.datePlaceholder}
              onChange={(e) => updateEntryField(entry.id, lang, 'date', e.target.value)}
            />
          </label>
        </div>

        <input
          className={`${styles.subtitle} ${isZh ? styles.fontZh : ''}`}
          value={d.subtitle}
          placeholder={text.entry.subtitlePlaceholder}
          onChange={(e) => updateEntryField(entry.id, lang, 'subtitle', e.target.value)}
        />

        <textarea
          ref={descRef}
          className={`${styles.desc} ${isZh ? styles.fontZh : ''}`}
          value={d.desc}
          placeholder={text.entry.descPlaceholder}
          rows={2}
          onChange={(e) => {
            updateEntryField(entry.id, lang, 'desc', e.target.value)
            e.target.style.height = 'auto'
            e.target.style.height = `${e.target.scrollHeight}px`
          }}
        />
      </div>

      <button
        className={styles.remove}
        onClick={() => removeEntry(modId, entry.id)}
        title={text.entry.remove}
      >
        ×
      </button>
    </div>
  )
}

function DragLineIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <rect y="1" width="10" height="1.5" rx="0.75" fill="currentColor" />
      <rect y="4.25" width="10" height="1.5" rx="0.75" fill="currentColor" />
      <rect y="7.5" width="10" height="1.5" rx="0.75" fill="currentColor" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <rect x="1.5" y="2.5" width="9" height="8" rx="2" stroke="currentColor" strokeWidth="1" />
      <path d="M3.5 1.5V3.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8.5 1.5V3.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M1.5 4.5H10.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}
