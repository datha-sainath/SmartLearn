import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  Map,
  Menu,
  Moon,
  PanelLeft,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { modules, lessons } from '../data/catalog'
import { lessonUrl, moduleUrl } from '../state'
import { ModuleIcon } from './Icons'

export const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/roadmap', label: 'Learning roadmap', icon: Map },
  {
    path: '/progress',
    label: 'My progress',
    icon: ChartNoAxesColumnIncreasing,
  },
]

export function Modal({ open, close, label, className, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      {children}
    </dialog>
  )
}

export function Sidebar({ path, current, openSearch, doneCount, close }) {
  return (
    <div className="sidebar-inner">
      <div className="brand-row">
        <a href="#/" className="brand" onClick={close}>
          <img src="/mark.svg" alt="" width="36" height="36" />
          SmartLearn
        </a>
        {close && (
          <button className="icon-btn" onClick={close} aria-label="Close menu">
            <X />
          </button>
        )}
      </div>
      <button className="search-launch" onClick={openSearch}>
        <Search size={16} />
        <span>Search course...</span>
        <kbd>
          {/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}
        </kbd>
      </button>
      <div className="nav-label">Workspace</div>
      <nav aria-label="Workspace" className="workspace-nav">
        {navItems.map(({ path: url, label, icon: Icon }) => (
          <a
            key={url}
            href={'#' + url}
            aria-current={path === url ? 'page' : undefined}
            onClick={close}
            className={path === url ? 'active' : ''}
          >
            <Icon size={18} />
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-label course-label">
        Course modules <span>15</span>
      </div>
      <nav aria-label="Course modules" className="modules-nav">
        {modules.map((m) => (
          <a
            key={m.id}
            href={moduleUrl(m.id)}
            onClick={close}
            aria-current={current?.id === m.id ? 'page' : undefined}
            className={current?.id === m.id ? 'selected' : ''}
          >
            <span className="nav-number">
              {String(m.number).padStart(2, '0')}
            </span>
            {m.short}
          </a>
        ))}
      </nav>
      <a className="sidebar-progress" href="#/progress" onClick={close}>
        <div>
          <span className="progress-symbol">
            <ChartNoAxesColumnIncreasing size={16} />
          </span>
          <strong>My learning progress</strong>
          <ChevronRight size={15} />
        </div>
        <div className="track">
          <i style={{ width: (doneCount / lessons.length) * 100 + '%' }} />
        </div>
        <small>
          {doneCount} of {lessons.length} published{' '}
          {lessons.length === 1 ? 'lesson' : 'lessons'} done
        </small>
      </a>
    </div>
  )
}

export function Header({ page, isLesson, theme, setTheme, openMenu }) {
  return (
    <header className="topbar">
      <div className="breadcrumbs">
        <button
          className="mobile-menu icon-btn"
          onClick={openMenu}
          aria-label="Open course menu"
        >
          <Menu />
        </button>
        <PanelLeft className="desktop-panel" size={17} />
        <a href="#/">Workspace</a>
        <ChevronRight size={14} />
        <span>{isLesson ? 'Lesson' : page}</span>
      </div>
      <div className="header-tools">
        <div className="theme-switch" aria-label="Color theme">
          {[
            ['light', Sun],
            ['dark', Moon],
          ].map(([t, Icon]) => (
            <button
              key={t}
              aria-label={'Use ' + t + ' mode'}
              aria-pressed={theme === t}
              className={theme === t ? 'chosen' : ''}
              onClick={() => setTheme(t)}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
        <span className="avatar" aria-label="Learner workspace">
          <GraduationCap size={19} />
        </span>
      </div>
    </header>
  )
}

export function SearchDialog({ open, close }) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const foundLessons = lessons.filter((item) =>
    item.title.toLowerCase().includes(needle),
  )
  const foundModules = modules.filter((m) =>
    [m.title, m.short, m.description, ...m.topics]
      .join(' ')
      .toLowerCase()
      .includes(needle),
  )
  const first = foundLessons[0]
    ? lessonUrl(foundLessons[0])
    : foundModules[0]
      ? moduleUrl(foundModules[0].id)
      : null
  return (
    <Modal
      open={open}
      close={close}
      label="Search the course"
      className="search-dialog"
    >
      <div className="search-field">
        <Search size={21} />
        <input
          autoFocus
          aria-label="Search lessons and modules"
          placeholder="Search lessons and modules..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && first) {
              window.location.hash = first
              close()
            }
          }}
        />
        <button onClick={close} className="icon-btn" aria-label="Close search">
          <X size={18} />
        </button>
      </div>
      <div className="search-results">
        {foundLessons.length > 0 && (
          <>
            <h3>Lessons</h3>
            {foundLessons.map((item) => (
              <a key={item.id} onClick={close} href={lessonUrl(item)}>
                <BookOpen size={18} />
                <span>{item.title}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </>
        )}
        {foundModules.length > 0 && (
          <>
            <h3>Modules</h3>
            {foundModules.map((m) => (
              <a key={m.id} onClick={close} href={moduleUrl(m.id)}>
                <ModuleIcon module={m} small />
                <span>{m.title}</span>
                <ChevronRight size={15} />
              </a>
            ))}
          </>
        )}
        {!first && (
          <p>No matches for “{query}”. Try a topic like Java or SQL.</p>
        )}
      </div>
    </Modal>
  )
}
