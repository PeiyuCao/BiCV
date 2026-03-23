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
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useResumeStore } from '../../store/resumeStore'
import { getUIText } from '../../content/uiText'
import { exportResumeByLanguage } from '../../utils/exportResume'
import ProfileBlock from '../profile/ProfileBlock'
import ModuleBlock from '../module/ModuleBlock'
import styles from './Workspace.module.css'

function Column({ lang }) {
  const modules = useResumeStore((s) => s.modules)
  const profile = useResumeStore((s) => s.profile)
  const reorderModules = useResumeStore((s) => s.reorderModules)
  const addModule = useResumeStore((s) => s.addModule)
  const text = getUIText(lang)
  const moduleIds = modules.map((m) => m.id)
  const isZh = lang === 'zh'

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd({ active, over }) {
    if (over && active.id !== over.id) {
      reorderModules(active.id, over.id)
    }
  }

  function handleExport(format) {
    exportResumeByLanguage({ lang, format, profile, modules })
  }

  return (
    <div className={`${styles.col} ${isZh ? styles.zh : styles.en}`}>
      <div className={`${styles.colHeader} ${isZh ? styles.zhHeader : styles.enHeader}`}>
        <div className={styles.colHeading}>
          <span className={styles.langBadge}>{isZh ? 'ZH' : 'EN'}</span>
          {text.workspace.resumeLabel}
        </div>

        <div className={styles.colActions}>
          <button
            className={`${styles.exportBtn} ${isZh ? styles.exportZh : styles.exportEn}`}
            onClick={() => handleExport('md')}
          >
            {text.workspace.exportMd}
          </button>
          <button
            className={`${styles.exportBtn} ${isZh ? styles.exportZh : styles.exportEn}`}
            onClick={() => handleExport('txt')}
          >
            {text.workspace.exportTxt}
          </button>
        </div>
      </div>

      <div className={styles.colBody}>
        <ProfileBlock lang={lang} />

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={moduleIds} strategy={verticalListSortingStrategy}>
            {modules.map((mod) => (
              <ModuleBlock key={mod.id} mod={mod} lang={lang} />
            ))}
          </SortableContext>
        </DndContext>

        <button
          className={`${styles.addModuleBtn} ${isZh ? styles.addZh : styles.addEn}`}
          onClick={addModule}
        >
          <PlusIcon />
          {text.workspace.addModule}
        </button>
      </div>
    </div>
  )
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Workspace() {
  return (
    <div className={styles.workspace}>
      <Column lang="zh" />
      <Column lang="en" />
    </div>
  )
}
