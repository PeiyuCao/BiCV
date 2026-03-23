import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useResumeStore } from '../../store/resumeStore'
import { getUIText } from '../../content/uiText'
import EntryCard from '../entry/EntryCard'
import styles from './ModuleBlock.module.css'

export default function ModuleBlock({ mod, lang }) {
  const updateModuleTitle = useResumeStore((s) => s.updateModuleTitle)
  const removeModule = useResumeStore((s) => s.removeModule)
  const addEntry = useResumeStore((s) => s.addEntry)
  const reorderEntries = useResumeStore((s) => s.reorderEntries)
  const text = getUIText(lang)
  const isZh = lang === 'zh'
  const entryIds = mod.entries.map((e) => e.id)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: mod.id })

  const moduleStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleEntryDragEnd({ active, over }) {
    if (over && active.id !== over.id) {
      reorderEntries(mod.id, active.id, over.id)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={moduleStyle}
      className={`${styles.module} ${isZh ? styles.zh : styles.en} ${isDragging ? styles.dragging : ''}`}
    >
      <div className={styles.header}>
        <button
          className={styles.dragHandle}
          {...attributes}
          {...listeners}
          title={text.module.drag}
        >
          <DragDotsIcon />
        </button>

        <input
          className={styles.title}
          value={mod[lang].title}
          placeholder={text.module.titlePlaceholder}
          onChange={(e) => updateModuleTitle(mod.id, lang, e.target.value)}
        />

        <div className={styles.actions}>
          <button
            className={styles.iconBtn}
            onClick={() => addEntry(mod.id)}
            title={text.module.addEntry}
          >
            <PlusSmIcon />
          </button>
          <button
            className={`${styles.iconBtn} ${styles.remove}`}
            onClick={() => removeModule(mod.id)}
            title={text.module.remove}
          >
            ×
          </button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleEntryDragEnd}
      >
        <SortableContext items={entryIds} strategy={verticalListSortingStrategy}>
          <div className={styles.entries}>
            {mod.entries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} lang={lang} modId={mod.id} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        className={`${styles.addEntryBtn} ${isZh ? styles.addZh : styles.addEn}`}
        onClick={() => addEntry(mod.id)}
      >
        <PlusSmIcon />
        {text.module.addEntry}
      </button>
    </div>
  )
}

function DragDotsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="4.5" cy="3.5" r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="3.5" r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="7" r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="7" r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="10.5" r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="10.5" r="1.2" fill="currentColor" />
    </svg>
  )
}

function PlusSmIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
      <path d="M5.5 1v9M1 5.5h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
