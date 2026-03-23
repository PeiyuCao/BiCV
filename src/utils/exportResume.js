import { getUIText } from '../content/uiText'

export function exportResumeByLanguage({ lang, format, profile, modules }) {
  const content =
    format === 'md'
      ? buildMarkdownResume(profile[lang], modules, lang)
      : buildPlainTextResume(profile[lang], modules, lang)

  const text = getUIText(lang)
  const mimeType = format === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8'
  const filename = `${text.export.fileBaseName}.${format}`

  downloadTextFile(content, filename, mimeType)
}

function buildMarkdownResume(profile, modules, lang) {
  const text = getUIText(lang)
  const lines = []

  lines.push(`# ${text.export.resumeTitle}`)
  lines.push('')
  lines.push(...renderProfileMarkdown(profile))
  lines.push('')

  for (const mod of modules) {
    lines.push(`## ${mod[lang].title || text.entry.untitledSection}`)
    lines.push('')
    lines.push(...renderEntriesMarkdown(mod.entries, lang))
    lines.push('')
  }

  return lines.join('\n').trim()
}

function renderProfileMarkdown(profile) {
  const lines = []
  lines.push(`**${profile.name || ''}**`)
  if (profile.tagline) lines.push(profile.tagline)
  const contacts = [profile.email, profile.phone, profile.link].filter(Boolean)
  if (contacts.length) lines.push(contacts.join(' | '))
  return lines
}

function renderEntriesMarkdown(entries, lang) {
  const text = getUIText(lang)
  if (!entries.length) return [`- ${text.entry.emptyItem}`]

  return entries.flatMap((entry) => {
    const item = entry[lang]
    const headingParts = [item.title, item.subtitle].filter(Boolean)
    const heading = headingParts.length ? headingParts.join(' | ') : text.entry.emptyItem
    const lines = [`- **${heading}**`]

    if (item.date) lines.push(`  - ${item.date}`)
    if (item.desc) lines.push(`  - ${item.desc}`)

    return lines
  })
}

function buildPlainTextResume(profile, modules, lang) {
  const text = getUIText(lang)
  const lines = []

  lines.push(text.export.resumeTitle.toUpperCase())
  lines.push('')
  lines.push(...renderProfilePlain(profile))
  lines.push('')

  for (const mod of modules) {
    lines.push(mod[lang].title || text.entry.untitledSection)
    lines.push(...renderEntriesPlain(mod.entries, lang))
    lines.push('')
  }

  return lines.join('\n').trim()
}

function renderProfilePlain(profile) {
  return [profile.name, profile.tagline, profile.email, profile.phone, profile.link].filter(Boolean)
}

function renderEntriesPlain(entries, lang) {
  const text = getUIText(lang)
  if (!entries.length) return [`- ${text.entry.emptyItem}`]

  return entries.flatMap((entry) => {
    const item = entry[lang]
    const headingParts = [item.title, item.subtitle].filter(Boolean)
    const lines = [`- ${headingParts.join(' | ') || text.entry.emptyItem}`]

    if (item.date) lines.push(`  ${item.date}`)
    if (item.desc) lines.push(`  ${item.desc}`)

    return lines
  })
}

function downloadTextFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
