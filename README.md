# Java Full Stack Master

[Open the learning website](https://smart-learn-java.vercel.app)

SmartLearn is a single-page React and Vite learning site for a first-time Java learner. Step 1 includes the full course roadmap and one complete lesson, **What is a computer?** The lesson follows a school shop bill from its two inputs to the total on the screen.

## Try the lesson

1. Open the dashboard and choose **Start learning**.
2. Read the five parts using **Previous**, **Next**, or the section tabs. The lesson includes a diagram, a runnable Java 25 example, a line-by-line explanation, the output, common mistakes, and interview questions at three levels.
3. Answer all five quiz questions and choose **Check answers**. Each answer includes feedback.
4. Try the pencil bill exercise. Use the notes box for your prediction. Open **Check your work** to compare.
5. Choose **Mark as done**. Open **My progress** to see the result. Choose **Marked as done** again to undo it.

The sidebar lists every module in syllabus order. Search by module, topic, or lesson with the search box or Ctrl+K (Command+K on a Mac). On a phone, open the menu in the top bar. The sun and moon switch the color theme. Completion, quiz answers, practice notes, and theme are kept in this browser on this device. Clearing site data clears them. Progress uses the number of published lessons as its total.

## Run locally

Use Node.js 22.12 or later and npm. Run these commands in the repository folder.

```sh
npm ci
npm run dev
```

Open the local address Vite prints. To check the production build locally, run the following commands.

```sh
npm run build
npm run preview
```

The website runs entirely in the browser. A JDK is needed only to run the lesson’s Java program on your own computer. With JDK 25 installed, copy the example to `ShopBill.java` and run `java ShopBill.java`. Its output is `60`.

## Course roadmap

| Module | Topics                                                                             |
| ------ | ---------------------------------------------------------------------------------- |
| 01     | Computers, the internet, and programming basics                                    |
| 02     | Core Java, syntax, OOP, strings, exceptions, collections, generics                 |
| 03     | Lambdas, streams, multithreading, virtual threads, JVM, memory, garbage collection |
| 04     | Data structures, algorithms, and coding interview patterns                         |
| 05     | SQL, MySQL, PostgreSQL, indexes, and transactions                                  |
| 06     | JDBC, Maven, Gradle, Git, and GitHub                                               |
| 07     | HTML, CSS, JavaScript, TypeScript, and React                                       |
| 08     | Spring, Spring Boot, REST APIs, JPA, and Hibernate                                 |
| 09     | Spring Security, JWT, and OAuth 2.0                                                |
| 10     | JUnit, Mockito, and integration testing                                            |
| 11     | Microservices, Kafka, Redis, and API gateways                                      |
| 12     | Docker, Kubernetes, CI/CD, and cloud basics                                        |
| 13     | Design patterns, SOLID, and system design                                          |
| 14     | Three guided projects, from easy to hard                                           |
| 15     | Topic and scenario questions, mock interviews, and resume tips                     |

Each module has an outline. Further lessons and project guides are added one module at a time after approval.

## Source layout

```text
src/
  App.jsx                 Shell, routes, and saved progress
  state.js                Browser navigation and storage
  components/             Dashboard, search, module reader, and quiz
  data/
    catalog.js            Small index for navigation and search
    modules/
      computer-basics/
        index.js          Module outline and lesson lookup
        what-is-a-computer.js
      ...                 One folder per module
public/                   Course artwork and app icon
```

Only the catalog loads with the dashboard. Opening a module loads its content through Vite’s lazy import map. Keep lesson text in its module folder. Add a unique lesson ID to the catalog and export the matching lesson from the module index. Keep IDs stable so saved work still points to the same lesson.

## Versions and teaching references

- Java 25 is the course’s long-term support (LTS) release. The first lesson compares its compact program form with the classic Java 17 entry point. [Oracle Java support roadmap](https://www.oracle.com/java/technologies/java-se-support-roadmap.html) · [Java first-program guide](https://dev.java/learn/first-steps/using-ides/intellij-idea/)
- Spring Boot 4 is the course’s backend track. Spring Boot 4.2 supports Java 25. [Spring Boot system requirements](https://docs.spring.io/spring-boot/system-requirements.html)
- React 19 powers the app. The lockfile records the installed dependency versions. [React versions](https://react.dev/versions) · [Vite guide](https://vite.dev/guide/)

## Deploy on Vercel

Import `datha-sainath/SmartLearn` into Vercel and use the repository root. The included configuration selects Vite, runs `npm run build`, and serves `dist`. The application requires no environment variables. Lesson links use hash routes so they work on refresh and when shared directly.
