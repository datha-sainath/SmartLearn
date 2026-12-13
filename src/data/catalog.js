// Lightweight search and navigation data. Lesson bodies load on demand.
import courseIndex from 'virtual:course-index'
import { formatLesson } from './format-lesson'

const roadmap = [
  {
    id: 'computer-basics',
    number: 1,
    short: 'Computer basics',
    title: 'Computer fundamentals',
    description:
      'Start with computers, the internet, and your first lines of code.',
    icon: 'monitor',
    color: 'mint',
    topics: [
      'What is a computer?',
      'How the internet connects devices',
      'Giving a computer instructions',
    ],
    lessons: [
      {
        id: 'what-is-a-computer',
        title: 'What is a computer?',
        minutes: 8,
      },
    ],
  },
  {
    id: 'core-java',
    number: 2,
    short: 'Core Java',
    title: 'Core Java',
    description:
      'Learn the rules of Java and how to build programs with objects.',
    icon: 'coffee',
    color: 'violet',
    topics: [
      'Syntax and variables',
      'Objects and classes (OOP)',
      'Strings and exceptions',
      'Collections and generics',
    ],
    lessons: [],
  },
  {
    id: 'advanced-java',
    number: 3,
    short: 'Advanced Java',
    title: 'Advanced Java',
    description:
      'Work with streams, threads, and the memory your programs use.',
    icon: 'cpu',
    color: 'orange',
    topics: [
      'Lambdas and streams',
      'Multithreading and virtual threads',
      'Java Virtual Machine (JVM)',
      'Memory and garbage collection',
    ],
    lessons: [],
  },
  {
    id: 'algorithms',
    number: 4,
    short: 'Data structures',
    title: 'Data structures & algorithms',
    description:
      'Organize data and find repeatable ways to solve coding problems.',
    icon: 'network',
    color: 'blue',
    topics: [
      'Arrays, lists, stacks, and queues',
      'Trees and graphs',
      'Searching and sorting',
      'Coding interview patterns',
    ],
    lessons: [],
  },
  {
    id: 'databases',
    number: 5,
    short: 'SQL & databases',
    title: 'SQL & databases',
    description:
      'Store facts in tables and ask clear questions about your data.',
    icon: 'database',
    color: 'mint',
    topics: [
      'MySQL and PostgreSQL',
      'SQL queries and joins',
      'Indexes',
      'Transactions',
    ],
    lessons: [],
  },
  {
    id: 'developer-tools',
    number: 6,
    short: 'Developer tools',
    title: 'Java developer tools',
    description:
      'Connect Java to a database, build your app, and track changes.',
    icon: 'wrench',
    color: 'orange',
    topics: ['JDBC', 'Maven and Gradle', 'Git and GitHub'],
    lessons: [],
  },
  {
    id: 'frontend',
    number: 7,
    short: 'Frontend development',
    title: 'Frontend development',
    description: 'Build the part of a website people see, read, and use.',
    icon: 'layout',
    color: 'blue',
    topics: ['HTML and CSS', 'JavaScript and TypeScript', 'React 19'],
    lessons: [],
  },
  {
    id: 'spring',
    number: 8,
    short: 'Spring & Spring Boot',
    title: 'Spring & Spring Boot',
    description: 'Build a Java service that answers requests and saves data.',
    icon: 'leaf',
    color: 'mint',
    topics: ['Spring and Spring Boot 4', 'REST APIs', 'JPA and Hibernate'],
    lessons: [],
  },
  {
    id: 'security',
    number: 9,
    short: 'Spring Security',
    title: 'Application security',
    description: 'Learn how an app checks who you are and what you can do.',
    icon: 'shield',
    color: 'violet',
    topics: ['Spring Security', 'JSON Web Tokens (JWT)', 'OAuth 2.0'],
    lessons: [],
  },
  {
    id: 'testing',
    number: 10,
    short: 'Testing',
    title: 'Testing Java applications',
    description:
      'Check one piece of code, then check how the pieces work together.',
    icon: 'flask',
    color: 'orange',
    topics: ['JUnit', 'Mockito', 'Integration testing'],
    lessons: [],
  },
  {
    id: 'microservices',
    number: 11,
    short: 'Microservices',
    title: 'Microservices & messaging',
    description: 'Connect small services and share work between them.',
    icon: 'boxes',
    color: 'blue',
    topics: ['Microservices', 'Kafka', 'Redis', 'API gateway'],
    lessons: [],
  },
  {
    id: 'deployment',
    number: 12,
    short: 'DevOps & cloud',
    title: 'Deployment & cloud',
    description: 'Package your app and learn how to run it for other people.',
    icon: 'cloud',
    color: 'mint',
    topics: ['Docker', 'Kubernetes basics', 'CI/CD', 'Cloud basics'],
    lessons: [],
  },
  {
    id: 'design',
    number: 13,
    short: 'System design',
    title: 'Patterns & system design',
    description: 'Plan software that stays understandable as it grows.',
    icon: 'workflow',
    color: 'violet',
    topics: ['Design patterns', 'SOLID', 'System design'],
    lessons: [],
  },
  {
    id: 'projects',
    number: 14,
    short: 'Guided projects',
    title: 'Three guided projects',
    description:
      'Put your skills to work on three projects with growing difficulty.',
    icon: 'folder',
    color: 'orange',
    topics: [
      'Easy · School supply tracker',
      'Medium · Library loan manager',
      'Hard · Online shop',
    ],
    lessons: [],
  },
  {
    id: 'interviews',
    number: 15,
    short: 'Interview preparation',
    title: 'Interview preparation',
    description:
      'Practice explaining what you know, from your first job to a senior role.',
    icon: 'messages',
    color: 'blue',
    topics: [
      'Questions by topic',
      'Scenario questions',
      'Mock interviews',
      'Resume tips',
    ],
    lessons: [],
  },
]

const loaders = import.meta.glob('./modules/*/index.js')
const courses = import.meta.glob('./modules/*/course.json', { import: 'default' })
export const modules = roadmap.map(module => ({
  ...module,
  lessons: [...module.lessons, ...(courseIndex[module.id] || [])]
}))

export async function loadModule(id) {
  const [module, course] = await Promise.all([
    loaders[`./modules/${id}/index.js`](),
    courses[`./modules/${id}/course.json`]?.() || [],
  ])
  return { outline: module.outline, lessons: {
    ...module.lessons, ...Object.fromEntries(course.map(item => [item.id, formatLesson(item)]))
  }}
}

export const lessons = modules.flatMap((module) =>
  module.lessons.map((lesson) => ({ ...lesson, moduleId: module.id })),
)
