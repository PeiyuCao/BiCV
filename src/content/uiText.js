export const uiText = {
  zh: {
    topBar: {
      logoSubtitle: '双语简历',
      hint: '拖动模块或条目，两栏会自动同步占位',
      saveDraft: '保存草稿',
    },
    workspace: {
      resumeLabel: '中文简历',
      addModule: '添加模块',
      exportMd: '导出 MD',
      exportTxt: '导出 TXT',
    },
    profile: {
      name: '姓名',
      tagline: '职位头衔 · 一句话简介',
      email: 'Email',
      phone: '电话',
      link: '链接',
    },
    module: {
      drag: '拖动模块',
      titlePlaceholder: '模块名称',
      addEntry: '添加条目',
      remove: '删除模块',
      newModule: '新模块',
    },
    entry: {
      emptyBadge: '待填写',
      drag: '拖动条目',
      titlePlaceholder: '（待填写）',
      subtitlePlaceholder: '公司 / 职位',
      dateLabel: '年份',
      datePlaceholder: '如 2021.07 - 至今',
      descPlaceholder: '在此描述经历...',
      remove: '删除',
      emptyItem: '（空）',
      untitledSection: '未命名模块',
    },
    export: {
      resumeTitle: '简历',
      sectionTitle: '中文',
      fileBaseName: 'bicv-resume-zh',
    },
    sync: {
      reorderModules: '两栏模块顺序已同步',
      addModule: '已在两栏同步创建新模块',
      reorderEntries: '两栏条目顺序已同步',
      addEntry: '占位已在另一栏自动创建',
    },
  },
  en: {
    topBar: {
      logoSubtitle: 'Bilingual Resume',
      hint: 'Drag modules or entries and keep both columns aligned automatically',
      saveDraft: 'Save Draft',
    },
    workspace: {
      resumeLabel: 'English Resume',
      addModule: 'Add Module',
      exportMd: 'Export MD',
      exportTxt: 'Export TXT',
    },
    profile: {
      name: 'Full Name',
      tagline: 'Title · One-line summary',
      email: 'Email',
      phone: 'Phone',
      link: 'Link',
    },
    module: {
      drag: 'Drag module',
      titlePlaceholder: 'Module name',
      addEntry: 'Add entry',
      remove: 'Remove module',
      newModule: 'New Module',
    },
    entry: {
      emptyBadge: 'Empty',
      drag: 'Drag entry',
      titlePlaceholder: '(To be filled)',
      subtitlePlaceholder: 'Company / Role',
      dateLabel: 'Year',
      datePlaceholder: 'e.g. Jul 2021 - Present',
      descPlaceholder: 'Describe this experience...',
      remove: 'Remove',
      emptyItem: '(empty)',
      untitledSection: 'Untitled Section',
    },
    export: {
      resumeTitle: 'Resume',
      sectionTitle: 'English',
      fileBaseName: 'bicv-resume-en',
    },
    sync: {
      reorderModules: 'Module order synced across both columns',
      addModule: 'New module created in both columns',
      reorderEntries: 'Entry order synced across both columns',
      addEntry: 'Placeholder entry created in the other column',
    },
  },
}

export function getUIText(lang) {
  return uiText[lang]
}
