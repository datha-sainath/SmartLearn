import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react'
import { loadModule } from '../data/catalog'
import { lessonUrl } from '../state'
import { ModuleIcon } from './Icons'
import { Lesson } from './Lesson'

export default function ModulePage({
  module,
  lessonId,
  step,
  done,
  toggleDone,
}) {
  const [content, setContent] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    loadModule(module.id)
      .then((data) => {
        if (active) setContent(data)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [module.id])
  if (failed)
    return (
      <section className="surface">
        <h1>The module could not load</h1>
        <p>Check your connection and try again.</p>
        <button
          className="btn primary"
          onClick={() => window.location.reload()}
        >
          Reload module
        </button>
      </section>
    )
  if (!content) return <p role="status">Opening module…</p>
  const info = module.lessons.find((item) => item.id === lessonId)
  if (info)
    return (
      <Lesson
        key={info.id}
        info={{ ...info, moduleId: module.id }}
        data={content.lessons[info.id]}
        step={step}
        module={module}
        done={done}
        toggleDone={() => toggleDone(info.id)}
      />
    )
  return (
    <>
      <a className="back-link" href="#/roadmap">
        <ArrowLeft size={15} />
        Learning roadmap
      </a>
      <div className="module-heading">
        <ModuleIcon module={module} />
        <div>
          <div className="module-index">
            Module {String(module.number).padStart(2, '0')} of 15
          </div>
          <h1>{module.title}</h1>
        </div>
      </div>
      <p className="lead">{module.description}</p>
      {module.lessons.length > 0 && (
        <section className="surface">
          <h2>Lessons</h2>
          {module.lessons.map((item) => (
            <a
              className="lesson-row"
              key={item.id}
              href={lessonUrl({ ...item, moduleId: module.id })}
            >
              <span className="module-icon violet">
                <BookOpen />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>
                  {done.includes(item.id) ? 'Completed' : 'Lesson'} ·{' '}
                  {item.minutes} min
                </small>
              </span>
              <ChevronRight size={18} />
            </a>
          ))}
        </section>
      )}
      <section className="surface">
        <h2>Module outline</h2>
        <ol className="outline">
          {content.outline.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
