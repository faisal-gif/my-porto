import { projects } from '@/data/projects'

// Nama teknologi di data skill dan data proyek tidak selalu identik
// ("React.js" vs "React 19", "Laravel" vs "Laravel 12"); bandingkan bentuk dasarnya
// tanpa nomor versi dan akhiran ".js".
export const norm = (name) =>
  name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*$/, '')
    .replace(/\.js$/, '')
    .replace(/[^a-z0-9]/g, '')

/** Listing yang memakai satu teknologi (dicocokkan lewat bentuk dasar). */
export const listingsUsing = (tech) => projects.filter((p) => p.stack.some((s) => norm(s) === norm(tech)))
