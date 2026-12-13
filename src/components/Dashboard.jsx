import { useState } from 'react'
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Flag,
  FolderCode,
  Layers3,
  ListFilter,
  Map,
  Play,
  Route,
} from 'lucide-react'
import { lessons, modules } from '../data/catalog'
import { lessonUrl, moduleUrl } from '../state'
import { ModuleIcon } from './Icons'

export function PageTitle({ children, subtitle }) {
  return (
    <div className="page-title">
      <h1>{children}</h1>
      <p>{subtitle}</p>
    </div>
  )
}

function Hero({ done }) {
  const next = lessons.find((item) => !done.includes(item.id)) || lessons[0]
  return (
    <section className="hero" aria-labelledby="course-name">
      <img
        className="hero-art"
        src="/workstation.webp"
        alt=""
        fetchPriority="high"
      />
      <div className="hero-inner">
        <div className="hero-kicker">
          <Route size={14} />
          Learning path
        </div>
        <h2 id="course-name">Java Full Stack Master</h2>
        <p>
          Learn the basics, build real projects, and get ready for your next
          interview.
        </p>
        <div className="tech-tags">
          <span>
            <i />
            Java 25 LTS
          </span>
          <span>
            <i />
            Spring Boot 4
          </span>
          <span>
            <i />
            React 19
          </span>
        </div>
        <a className="btn hero-btn" href={lessonUrl(next)}>
          <Play size={15} fill="currentColor" />
          {done.includes(next.id) ? 'Review lesson' : 'Start learning'}
        </a>
      </div>
    </section>
  )
}

export function Stats({ done }) {
  const percent = Math.round((done.length / lessons.length) * 100)
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-icon violet">
          <Layers3 />
        </span>
        <div>
          <small>Course modules</small>
          <strong>{modules.length}</strong>
        </div>
      </div>
      <div className="stat">
        <span className="stat-icon orange">
          <FolderCode />
        </span>
        <div>
          <small>Projects in the path</small>
          <strong>3</strong>
        </div>
      </div>
      <a className="stat" href="#/progress">
        <span className="stat-icon mint">
          <CircleCheck />
        </span>
        <div>
          <small>Lesson progress</small>
          <strong>
            {percent}
            <em>%</em>
          </strong>
        </div>
        <div className="mini-track">
          <i style={{ width: percent + '%' }} />
        </div>
      </a>
    </div>
  )
}

export function Roadmap({ done, standalone = false }) {
  const [filter, setFilter] = useState('all')
  const visible = modules.filter(
    (m) =>
      filter === 'all' ||
      (filter === 'available'
        ? m.lessons.length > 0
        : m.lessons.some((item) => done.includes(item.id))),
  )
  return (
    <section className="roadmap" aria-label="Learning roadmap">
      <div className="section-head">
        <div>
          {standalone ? <h1>Learning roadmap</h1> : <h2>Learning roadmap</h2>}
          <p>Follow the modules in order, one step at a time.</p>
        </div>
        <label className="filter">
          <ListFilter size={16} />
          <select
            value={filter}
            aria-label="Filter modules"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All modules</option>
            <option value="available">With lessons</option>
            <option value="completed">With completed lessons</option>
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      <div className="card-grid">
        {visible.map((m) => (
          <a className="course-card" key={m.id} href={moduleUrl(m.id)}>
            <div className="card-top">
              <ModuleIcon module={m} />
              <span className="module-index">
                Module {String(m.number).padStart(2, '0')}
              </span>
            </div>
            <h3>{m.title}</h3>
            <p>{m.description}</p>
            <div className="card-foot">
              <span>
                {m.lessons.length > 0 ? (
                  <>
                    <BookOpen size={14} />
                    {m.lessons.length} {m.lessons.length === 1 ? 'lesson' : 'lessons'}
                  </>
                ) : (
                  <>
                    <Map size={14} />
                    Module outline
                  </>
                )}
              </span>
              <ChevronRight size={16} />
            </div>
          </a>
        ))}
      </div>
      {!visible.length && (
        <div className="empty-state">
          <Flag />
          <h3>No lessons marked as done yet</h3>
          <p>Finish a lesson and mark it as done to see its module here.</p>
          <a className="text-link" href={lessonUrl(lessons[0])}>
            Open the first lesson
          </a>
        </div>
      )}
    </section>
  )
}

export function Dashboard({ done }) {
  return (
    <>
      <PageTitle subtitle="Your home for learning Java full stack development.">
        Learning dashboard
      </PageTitle>
      <Hero done={done} />
      <Stats done={done} />
      <Roadmap done={done} />
    </>
  )
}

export function Progress({ done }) {
  return (
    <>
      <PageTitle subtitle="Your completed lessons are saved in this browser.">
        My progress
      </PageTitle>
      <Stats done={done} />
      <section className="surface">
        <h2>Published lessons</h2>
        <div className="lesson-list">
          {lessons.map((item) => (
            <a className="lesson-row" key={item.id} href={lessonUrl(item)}>
              <span className="module-icon violet">
                {done.includes(item.id) ? <Check /> : <BookOpen />}
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>
                  {done.includes(item.id) ? 'Completed' : 'Ready to learn'}
                </small>
              </span>
              <ChevronRight size={17} />
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
