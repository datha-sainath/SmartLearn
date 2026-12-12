import { Fragment, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Code2,
  Copy,
  ExternalLink,
  Flag,
  Keyboard,
  Lightbulb,
  Monitor,
  Settings,
  Terminal,
} from 'lucide-react'
import { lessonUrl, moduleUrl, useSaved } from '../state'
import { lessons } from '../data/catalog'

const sections = [
  ['learn', 'Learn the idea'],
  ['code', 'Code example'],
  ['interview', 'Interview prep'],
  ['quiz', 'Quick quiz'],
  ['practice', 'Practice task'],
]

function Learn({ data }) {
  const icons = [Keyboard, Settings, Monitor]
  return (
    <>
      <h2>What is it?</h2>
      <div className="example">
        <Lightbulb size={20} />
        <p>{data.example}</p>
      </div>
      <p>{data.what}</p>
      <h2>Why do we need it?</h2>
      <p>{data.why}</p>
      <h2>How does it work?</h2>
      <p>{data.how}</p>
      <ol className="diagram" aria-label={data.diagramTitle}>
        {data.diagram.map(({ title, text }, i) => {
          const Icon = icons[i]
          return (
            <li key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
              {i < 2 && <ArrowRight className="diagram-arrow" size={16} />}
            </li>
          )
        })}
      </ol>
      <p>{data.memory}</p>
    </>
  )
}

function Highlight({ line }) {
  const parts = line.split(/(\b(?:int|void|main|println|IO|\d+)\b)/g)
  return parts.map((part, i) => {
    const type = ['int', 'void'].includes(part)
      ? 'keyword'
      : ['main', 'println'].includes(part)
        ? 'method'
        : /^\d+$/.test(part)
          ? 'number'
          : part === 'IO'
            ? 'class'
            : ''
    return type ? (
      <span className={'token-' + type} key={i}>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  })
}

function Code({ data }) {
  const [copy, setCopy] = useState('Copy')
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(data.code.join('\n'))
      setCopy('Copied')
    } catch {
      setCopy('Select code to copy')
    }
  }
  return (
    <>
      <h2>{data.codeTitle}</h2>
      <p>{data.codeIntro}</p>
      <div className="code-panel">
        <div className="code-head">
          <span>
            <Code2 size={16} />
            {data.filename}
          </span>
          <button onClick={copyCode} aria-live="polite">
            {copy === 'Copied' ? <Check size={14} /> : <Copy size={14} />}{' '}
            {copy}
          </button>
        </div>
        <pre tabIndex={0}>
          <code>
            {data.code.map((line, i) => (
              <Fragment key={i}>
                <Highlight line={line} />
                {i < data.code.length - 1 ? '\n' : ''}
              </Fragment>
            ))}
          </code>
        </pre>
        <div className="output">
          <span>
            <Terminal size={14} />
            Output
          </span>
          <samp>{data.output}</samp>
        </div>
      </div>
      <h2>Read it line by line</h2>
      <ol className="line-notes">
        {data.explanation.map((text, i) => (
          <li key={text}>
            <code>{data.code[i].trim()}</code>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <h2>Run it yourself</h2>
      <p>{data.run}</p>
      <a
        className="text-link"
        href={data.kitUrl}
        target="_blank"
        rel="noreferrer"
      >
        Find the Java 25 JDK <ExternalLink size={14} />
      </a>
      <h2>Older Java in interviews</h2>
      <p>{data.legacy}</p>
      <a
        className="text-link"
        href={data.source[1]}
        target="_blank"
        rel="noreferrer"
      >
        {data.source[0]} <ExternalLink size={14} />
      </a>
    </>
  )
}

function Interview({ data }) {
  return (
    <>
      <h2>Common mistakes</h2>
      {data.mistakes.map(([title, text]) => (
        <div className="mistake" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
      <h2>Interview questions</h2>
      <p>Try each question out loud. Open it to check your answer.</p>
      {data.interview.map(([level, q, a]) => (
        <details className="answer" key={level}>
          <summary>
            <span className="level">{level}</span>
            <strong>{q}</strong>
            <ChevronDown size={16} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  )
}

function Quiz({ questions, id }) {
  const valid = (v) =>
    v &&
    typeof v === 'object' &&
    typeof v.graded === 'boolean' &&
    Array.isArray(v.answers) &&
    v.answers.length === questions.length &&
    v.answers.every(
      (a, i) =>
        Number.isInteger(a) && a >= -1 && a < questions[i].choices.length,
    ) &&
    (!v.graded || v.answers.every((a) => a >= 0))
  const blank = { answers: questions.map(() => -1), graded: false }
  const [attempt, setAttempt] = useSaved('smartlearn.quiz.' + id, blank, valid)
  const score = questions.filter(
    (q, i) => attempt.answers[i] === q.answer,
  ).length
  return (
    <>
      <h2>Check what you learned</h2>
      <p>Choose one answer for each of the five questions.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setAttempt({ ...attempt, graded: true })
        }}
      >
        {questions.map((q, i) => (
          <fieldset className="quiz-question" key={q.question}>
            <legend>
              {i + 1}. {q.question}
            </legend>
            {q.choices.map((choice, j) => (
              <label
                key={choice}
                className={
                  'choice ' +
                  (attempt.graded && q.answer === j ? 'correct' : '')
                }
              >
                <input
                  type="radio"
                  name={'q' + i}
                  value={j}
                  required
                  disabled={attempt.graded}
                  checked={attempt.answers[i] === j}
                  onChange={() =>
                    setAttempt({
                      graded: false,
                      answers: attempt.answers.map((a, k) => (k === i ? j : a)),
                    })
                  }
                />
                {choice}
              </label>
            ))}
            {attempt.graded && (
              <p className="feedback">
                <strong>
                  {attempt.answers[i] === q.answer
                    ? 'Correct.'
                    : 'Answer: ' + q.choices[q.answer] + '.'}
                </strong>{' '}
                {q.reason}
              </p>
            )}
          </fieldset>
        ))}
        {attempt.graded ? (
          <div className="quiz-result" role="status">
            <strong>
              You scored {score} out of {questions.length}.
            </strong>
            <button
              className="btn secondary"
              type="button"
              onClick={() => setAttempt(blank)}
            >
              Try again
            </button>
          </div>
        ) : (
          <button className="btn primary" type="submit">
            Check answers
          </button>
        )}
      </form>
    </>
  )
}

function Practice({ task, id }) {
  const [notes, setNotes] = useSaved(
    'smartlearn.notes.' + id,
    '',
    (v) => typeof v === 'string',
  )
  return (
    <>
      <h2>{task.title}</h2>
      <div className="example">
        <Flag size={20} />
        <p>{task.intro}</p>
      </div>
      <ol className="practice-steps">
        {task.steps.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      <label className="notes-label" htmlFor="notes">
        Your practice notes
      </label>
      <textarea
        id="notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your inputs, steps, and expected output..."
        rows={5}
      />
      <small className="notes-hint">Saved in this browser as you type.</small>
      <details className="answer">
        <summary>
          <strong>Check your work</strong>
          <ChevronDown size={17} />
        </summary>
        <p>{task.solution}</p>
      </details>
    </>
  )
}

export function Lesson({ info, data, module, step, done, toggleDone }) {
  const index = sections.findIndex(([id]) => id === step)
  const current = index < 0 ? 0 : index
  const complete = done.includes(info.id)
  const views = [
    <Learn data={data} />,
    <Code data={data} />,
    <Interview data={data} />,
    <Quiz questions={data.quiz} id={info.id} />,
    <Practice task={data.practice} id={info.id} />,
  ]
  const lessonIndex = lessons.findIndex((item) => item.id === info.id)
  const priorLesson = lessons[lessonIndex - 1]
  const followingLesson = lessons[lessonIndex + 1]
  const previous =
    current > 0
      ? lessonUrl(info, sections[current - 1][0])
      : priorLesson
        ? lessonUrl(priorLesson, 'practice')
        : moduleUrl(module.id)
  const next =
    current < sections.length - 1
      ? lessonUrl(info, sections[current + 1][0])
      : followingLesson
        ? lessonUrl(followingLesson)
        : '#/progress'
  return (
    <>
      <a className="back-link" href={moduleUrl(module.id)}>
        <ArrowLeft size={15} />
        {module.title}
      </a>
      <div className="lesson-heading">
        <div>
          <div className="lesson-meta">
            <BookOpen size={15} />
            Module {String(module.number).padStart(2, '0')}
            <span>·</span>
            <Clock3 size={15} />
            {info.minutes} min
          </div>
          <h1>{data.title}</h1>
        </div>
        <button
          className={'btn ' + (complete ? 'completed' : 'secondary')}
          onClick={toggleDone}
          aria-pressed={complete}
        >
          <CircleCheck size={16} />
          {complete ? 'Marked as done' : 'Mark as done'}
        </button>
      </div>
      <nav className="section-tabs" aria-label="Lesson sections">
        {sections.map(([id, title], i) => (
          <a
            key={id}
            href={lessonUrl(info, id)}
            aria-current={i === current ? 'step' : undefined}
            className={i === current ? 'active' : ''}
          >
            {title}
          </a>
        ))}
      </nav>
      <article className="reader" key={current}>
        {views[current]}
      </article>
      <nav className="lesson-pager" aria-label="Lesson navigation">
        <a className="btn secondary" href={previous}>
          <ArrowLeft size={15} />
          Previous
        </a>
        <span>
          Part {current + 1} of {sections.length}
        </span>
        <a className="btn primary" href={next}>
          {next === '#/progress' ? 'My progress' : 'Next'}
          <ArrowRight size={15} />
        </a>
      </nav>
    </>
  )
}
