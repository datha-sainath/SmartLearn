import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

// Emit only navigation metadata into the initial bundle. Vite builds each
// module's lesson bodies into a separate chunk.
export function curriculumIndex() {
  const virtual = 'virtual:course-index'
  return {
    name: 'smartlearn-course-index',
    resolveId(id) { if (id === virtual) return '\0' + virtual },
    load(id) {
      if (id !== '\0' + virtual) return
      const base = resolve('src/data/modules')
      const index = {}
      const ids = new Set(['what-is-a-computer'])
      for (const folder of readdirSync(base)) {
        const path = resolve(base, folder, 'course.json')
        if (!existsSync(path)) continue
        this.addWatchFile(path)
        const items = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
        index[folder] = items.map(item => {
          validateLesson(item, folder, ids)
          const words = JSON.stringify(item).split(/\s+/).length
          return {id: item.id, title: item.title, minutes: item.minutes || Math.max(5, Math.ceil(words / 140) + 3)}
        })
      }
      return 'export default ' + JSON.stringify(index)
    }
  }
}

function validateLesson(item, folder, ids) {
  const fail = field => { throw new Error(`Invalid ${field} in ${folder}/${item.id}`) }
  const text = x => typeof x === 'string' && x.trim().length > 0
  const tuple = (value, size) => Array.isArray(value) && value.length === size && value.every(text)
  if (!text(item.id) || !/^[a-z0-9-]+$/.test(item.id) || ids.has(item.id)) fail('lesson ID')
  ids.add(item.id)
  for (const field of ['title','example','what','why','filename','output','run']) {
    if (!text(item[field])) fail(field)
  }
  for (const [key, min] of [['flow', 3], ['lines', 1], ['mistakes', 2], ['interview', 3]]) {
    if (!Array.isArray(item[key]) || item[key].length < min || !item[key].every(x => tuple(x, 2))) fail(key)
  }
  if (item.interview.length !== 3) fail('interview levels')
  if (!Array.isArray(item.quiz) || item.quiz.length !== 5 || !item.quiz.every(q => tuple(q, 5) && new Set(q.slice(1,4)).size === 3)) fail('five quiz questions')
  if (!Array.isArray(item.practice) || !text(item.practice[0]) || !Array.isArray(item.practice[1]) || !item.practice[1].length || !item.practice[1].every(text) || !text(item.practice[2])) fail('practice task')
  if (!tuple(item.source,2) || !item.source[1].startsWith('https://')) fail('reference')
}
