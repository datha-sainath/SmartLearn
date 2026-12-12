import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { lessons, modules } from './data/catalog'
import { useRoute, useSaved } from './state'
import {
  Header,
  Modal,
  navItems,
  SearchDialog,
  Sidebar,
} from './components/Navigation'
import { Dashboard, Progress, Roadmap } from './components/Dashboard'

const ModulePage = lazy(() => import('./components/ModulePage'))
const validDone = (v) =>
  Array.isArray(v) && v.every((id) => typeof id === 'string')
const validTheme = (v) => v === 'light' || v === 'dark'

export default function App() {
  const path = useRoute()
  const [, area, moduleId, lessonId, step] = path.split('/')
  const current =
    area === 'modules' ? modules.find((m) => m.id === moduleId) : null
  const [saved, setDone] = useSaved('smartlearn.done', [], validDone)
  const done = lessons
    .filter((item) => saved.includes(item.id))
    .map((item) => item.id)
  const [theme, setTheme] = useSaved('smartlearn.theme', 'light', validTheme)
  const [search, setSearch] = useState(false)
  const [menu, setMenu] = useState(false)
  const [storageError, setStorageError] = useState(false)
  const main = useRef(null)
  const previous = useRef(path)
  const page =
    current?.short ||
    navItems.find((n) => n.path === path)?.label ||
    'Page not found'
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])
  useEffect(() => {
    document.title =
      (current?.lessons.find((l) => l.id === lessonId)?.title || page) +
      ' · Java Full Stack Master'
    window.scrollTo(0, 0)
    if (previous.current !== path) main.current?.focus({ preventScroll: true })
    previous.current = path
    setMenu(false)
    setSearch(false)
  }, [path, page, current, lessonId])
  useEffect(() => {
    const shortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenu(false)
        setSearch((v) => !v)
      }
    }
    const warn = () => setStorageError(true)
    window.addEventListener('keydown', shortcut)
    window.addEventListener('storage-unavailable', warn)
    return () => {
      window.removeEventListener('keydown', shortcut)
      window.removeEventListener('storage-unavailable', warn)
    }
  }, [])
  function toggleDone(id) {
    setDone(
      done.includes(id) ? done.filter((item) => item !== id) : [...done, id],
    )
  }
  const sideProps = {
    path,
    current,
    doneCount: done.length,
    openSearch: () => {
      setMenu(false)
      setSearch(true)
    },
  }
  let body
  if (current)
    body = (
      <Suspense fallback={<p role="status">Opening module…</p>}>
        <ModulePage
          key={current.id}
          module={current}
          lessonId={lessonId}
          step={step}
          done={done}
          toggleDone={toggleDone}
        />
      </Suspense>
    )
  else if (path === '/') body = <Dashboard done={done} />
  else if (path === '/roadmap') body = <Roadmap done={done} standalone />
  else if (path === '/progress') body = <Progress done={done} />
  else
    body = (
      <div className="surface">
        <h1>Page not found</h1>
        <a className="text-link" href="#/">
          Open the dashboard
        </a>
      </div>
    )
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <aside className="sidebar">
        <Sidebar {...sideProps} />
      </aside>
      <div className="workspace">
        <Header
          theme={theme}
          setTheme={setTheme}
          page={page}
          isLesson={!!lessonId}
          openMenu={() => setMenu(true)}
        />
        <main id="main" ref={main} tabIndex={-1}>
          {body}
        </main>
      </div>
      <Modal
        open={menu}
        close={() => setMenu(false)}
        className="drawer"
        label="Course menu"
      >
        <Sidebar {...sideProps} close={() => setMenu(false)} />
      </Modal>
      {search && <SearchDialog open close={() => setSearch(false)} />}
      {storageError && (
        <div role="status" className="storage-warning">
          Your browser could not save this change. You can keep working in this
          tab.
          <button
            aria-label="Dismiss message"
            onClick={() => setStorageError(false)}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  )
}
