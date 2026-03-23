# BiCV

[中文 README](./README.md)

BiCV is a bilingual resume editor with side-by-side Chinese and English columns. It focuses on structured editing, drag-and-drop organization, and per-language export.

## Deployment

This project is built with Vite.

```bash
npm install
npm run build
npm run preview
```

For local development:

```bash
npm run dev
```

The production build is generated in `dist/` and can be deployed to any static hosting platform.

## Current Features

- Side-by-side Chinese and English resume editing
- Shared structural data across both columns, with synced module and entry ordering
- Drag and drop for modules
- Drag and drop for entries within a module
- Add and remove modules and entries
- Inline editing for profile info, section titles, entry titles, subtitles, dates, and descriptions
- A clearer date input UI styled as a dedicated time field
- Auto-resizing description textarea for smoother editing
- Per-language export for both `Markdown` and `TXT`

## In Progress

- Multi-language support
- Automatic translation to generate first drafts in other languages
- Rich text editing with more advanced formatting options such as emphasis and lists
- Draft saving and multi-file management for handling multiple resumes
