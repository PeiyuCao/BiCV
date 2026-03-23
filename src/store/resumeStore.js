import { create } from 'zustand'
import { getUIText } from '../content/uiText'

const seed = [
  {
    id: 'm1',
    zh: { title: '工作经历' },
    en: { title: 'Work Experience' },
    entries: [
      {
        id: 'e1',
        zh: {
          title: '字节跳动',
          subtitle: '高级产品经理',
          date: '2021.07 - 至今',
          desc: '负责抖音 B 端广告产品的核心功能规划与迭代，推动 MAU 提升 40%，建立跨团队需求对齐机制。',
        },
        en: {
          title: 'ByteDance',
          subtitle: 'Senior Product Manager',
          date: 'Jul 2021 - Present',
          desc: "Led roadmap for TikTok's B2B advertising suite; grew MAU 40% YoY and established cross-team alignment processes.",
        },
      },
      {
        id: 'e2',
        zh: {
          title: '腾讯',
          subtitle: '产品经理',
          date: '2019.06 - 2021.06',
          desc: '负责企业微信 SaaS 模块从 0 到 1 的设计与上线，累计服务企业客户 5000+，NPS 提升至 72。',
        },
        en: {
          title: 'Tencent',
          subtitle: 'Product Manager',
          date: 'Jun 2019 - Jun 2021',
          desc: 'Owned 0-to-1 design and launch of Enterprise WeChat SaaS module; onboarded 5,000+ clients and raised NPS to 72.',
        },
      },
    ],
  },
  {
    id: 'm2',
    zh: { title: '教育背景' },
    en: { title: 'Education' },
    entries: [
      {
        id: 'e3',
        zh: {
          title: '北京大学',
          subtitle: '计算机科学与技术，本科',
          date: '2015 - 2019',
          desc: 'GPA 3.8/4.0，连续两年获得一等奖学金，本科毕设荣获院级优秀论文。',
        },
        en: {
          title: 'Peking University',
          subtitle: 'B.Sc. Computer Science',
          date: '2015 - 2019',
          desc: 'GPA 3.8/4.0. First-class scholarship two consecutive years. Thesis awarded Outstanding Undergraduate Paper.',
        },
      },
    ],
  },
  {
    id: 'm3',
    zh: { title: '技能' },
    en: { title: 'Skills' },
    entries: [
      {
        id: 'e4',
        zh: {
          title: '产品工具',
          subtitle: '',
          date: '',
          desc: 'Figma · Axure · Jira · Confluence · 飞书',
        },
        en: {
          title: 'Product Tools',
          subtitle: '',
          date: '',
          desc: 'Figma · Axure · Jira · Confluence · Lark',
        },
      },
      {
        id: 'e5',
        zh: {
          title: '数据分析',
          subtitle: '',
          date: '',
          desc: 'SQL · Python (Pandas) · Tableau · 神策数据',
        },
        en: {
          title: 'Data & Analytics',
          subtitle: '',
          date: '',
          desc: 'SQL · Python (Pandas) · Tableau · Sensors Data',
        },
      },
    ],
  },
]

let modCount = 200
let entryCount = 200

export const useResumeStore = create((set) => ({
  modules: seed,
  syncMsg: null,

  profile: {
    zh: {
      name: '陈思远',
      tagline: '高级产品经理 · 专注 B2B SaaS 增长与用户体验',
      email: 'chen.siyuan@email.com',
      phone: '138-0000-0000',
      link: 'linkedin.com/in/chensiyuan',
    },
    en: {
      name: 'Siyuan Chen',
      tagline: 'Senior Product Manager · B2B SaaS Growth & User Experience',
      email: 'chen.siyuan@email.com',
      phone: '+86 138-0000-0000',
      link: 'linkedin.com/in/chensiyuan',
    },
  },

  updateProfile: (lang, field, value) =>
    set((state) => ({
      profile: {
        ...state.profile,
        [lang]: {
          ...state.profile[lang],
          [field]: value,
        },
      },
    })),

  reorderModules: (activeId, overId) =>
    set((state) => {
      const modules = [...state.modules]
      const from = modules.findIndex((module) => module.id === activeId)
      const to = modules.findIndex((module) => module.id === overId)

      if (from < 0 || to < 0 || from === to) return state

      const [item] = modules.splice(from, 1)
      modules.splice(to, 0, item)

      return {
        modules,
        syncMsg: getUIText('zh').sync.reorderModules,
      }
    }),

  addModule: () =>
    set((state) => {
      const id = `m_${++modCount}`

      return {
        modules: [
          ...state.modules,
          {
            id,
            zh: { title: getUIText('zh').module.newModule },
            en: { title: getUIText('en').module.newModule },
            entries: [],
          },
        ],
        syncMsg: getUIText('zh').sync.addModule,
      }
    }),

  removeModule: (modId) =>
    set((state) => ({
      modules: state.modules.filter((module) => module.id !== modId),
    })),

  updateModuleTitle: (modId, lang, value) =>
    set((state) => ({
      modules: state.modules.map((module) =>
        module.id !== modId
          ? module
          : {
              ...module,
              [lang]: {
                ...module[lang],
                title: value,
              },
            }
      ),
    })),

  reorderEntries: (modId, activeId, overId) =>
    set((state) => ({
      modules: state.modules.map((module) => {
        if (module.id !== modId) return module

        const entries = [...module.entries]
        const from = entries.findIndex((entry) => entry.id === activeId)
        const to = entries.findIndex((entry) => entry.id === overId)

        if (from < 0 || to < 0 || from === to) return module

        const [item] = entries.splice(from, 1)
        entries.splice(to, 0, item)

        return { ...module, entries }
      }),
      syncMsg: getUIText('zh').sync.reorderEntries,
    })),

  addEntry: (modId) =>
    set((state) => {
      const id = `e_${++entryCount}`

      return {
        modules: state.modules.map((module) =>
          module.id !== modId
            ? module
            : {
                ...module,
                entries: [
                  ...module.entries,
                  {
                    id,
                    zh: { title: '', subtitle: '', date: '', desc: '' },
                    en: { title: '', subtitle: '', date: '', desc: '' },
                  },
                ],
              }
        ),
        syncMsg: getUIText('zh').sync.addEntry,
      }
    }),

  removeEntry: (modId, entryId) =>
    set((state) => ({
      modules: state.modules.map((module) =>
        module.id !== modId
          ? module
          : {
              ...module,
              entries: module.entries.filter((entry) => entry.id !== entryId),
            }
      ),
    })),

  updateEntryField: (entryId, lang, field, value) =>
    set((state) => ({
      modules: state.modules.map((module) => ({
        ...module,
        entries: module.entries.map((entry) =>
          entry.id !== entryId
            ? entry
            : {
                ...entry,
                [lang]: {
                  ...entry[lang],
                  [field]: value,
                },
              }
        ),
      })),
    })),

  clearSync: () => set({ syncMsg: null }),
}))
