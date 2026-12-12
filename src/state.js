import { useEffect, useState } from 'react'

export function useRoute() {
  const read = () => window.location.hash.slice(1) || '/'
  const [path, setPath] = useState(read)
  useEffect(() => {
    const update = () => setPath(read())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return path
}

export function useSaved(key, fallback, valid) {
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(key))
      return valid(value) ? value : fallback
    } catch {
      return fallback
    }
  }
  const [value, setValue] = useState(read)
  useEffect(() => {
    const sync = (event) => {
      if (!event.key || event.key === key) setValue(read())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key])
  function save(next) {
    setValue(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      window.dispatchEvent(new Event('storage-unavailable'))
    }
  }
  return [value, save]
}

export const moduleUrl = (id) => '#/modules/' + id
export const lessonUrl = (item, step = 'learn') =>
  moduleUrl(item.moduleId) + '/' + item.id + '/' + step
