# Build Phases, Project Structure & Testing Conventions for AI Agents

## 1. Target Angular + Ionic + Capacitor Folder Structure

```text
src/
  app/
    core/
      auth/
      guards/
      interceptors/
      services/
      models/
      repositories/        # Abstract repository interfaces (backend-agnostic)
      permissions/
    shared/
      components/
      directives/
      pipes/
      utilities/
    features/              # Student-facing feature modules
      home/
      categories/
      courses/
      learning-path/
      modules/
      topics/
      lessons/
      visualizations/
      practice/
      quizzes/
      progress/
      bookmarks/
      profile/
    admin/                 # Admin CMS feature modules
      dashboard/
      categories/
      courses/
      modules/
      topics/
      lessons/
      content-blocks/
      visualizations/
      problems/
      quizzes/
      media-library/
      users/
      analytics/
      audit-logs/
    visualization-engine/
      core/
      event-player/
      renderers/
        array/ linked-list/ stack/ queue/ tree/ graph/ sorting/ recursion/ dp-table/
        architecture-diagram/ request-flow/ load-balancer/ cache/ database/ message-queue/
    infrastructure/
      firebase/
      repositories/        # Concrete Firebase implementations (later swappable for NestJS HTTP repos)
      storage/
    app.routes.ts
    app.config.ts
  assets/
  environments/
```

### Required Repository Interfaces (`core/repositories/`)

`CategoryRepository`, `CourseRepository`, `ModuleRepository`, `TopicRepository`, `LessonRepository`, `VisualizationRepository`, `ProblemRepository`, `QuizRepository`, `ProgressRepository`, `BookmarkRepository`.

---

## 2. Development Roadmap (Phases 1–13)

1. **Phase 1 — Project Foundation:** Angular + Ionic + Capacitor setup, routing, theme system, shared components, env & Firebase config.
2. **Phase 2 — Authentication:** Register, login, password reset, user profiles, auth guards, RBAC.
3. **Phase 3 — Dynamic Content Backend:** Repositories, Firestore schema, security rules, initial seed content.
4. **Phase 4 — Student Course Experience:** Home dashboard, category/course listing, course details, learning path, lesson player, prev/next nav.
5. **Phase 5 — Admin CMS:** Dashboard, category/course/module/topic/lesson/content-block editors, draft/review/publish workflow.
6. **Phase 6 — Visualization Engine:** Player controls, event schema, DSA renderers, architecture diagram & request-flow renderers.
7. **Phase 7 — System Design Content:** System Design & HLD/LLD paths, interactive scaling/caching/replication/microservices simulations.
8. **Phase 8 — DSA Content:** Complete DSA roadmap (20 modules), coding problems, problem visualizations, code examples (JS, Python, Java, C++).
9. **Phase 9 — Quizzes & Progress:** Quiz engine, attempts, scoring, progress tracking, bookmarks, learning history.
10. **Phase 10 — Mobile Optimization:** Responsive design, Capacitor Android/iOS builds, offline-friendly caching, push notifications.
11. **Phase 11 — Security & Performance:** Rules audit, App Check, permission tests, query optimization, pagination, storage optimization, usage/cost alerts, accessibility.
12. **Phase 12 — Production Release:** Prod config, CI/CD, app signing, Web/Android/iOS release, monitoring.
13. **Phase 13 — Future Enhancements:** NestJS + PostgreSQL + Redis, isolated code execution workers, automated code tracing, advanced analytics, AI learning features, payments/subscriptions.

---

## 3. Initial Seed Categories (12)

1. Data Structures and Algorithms (20 modules)
2. System Design (11 modules + 11 real-world designs)
3. Low-Level Design (12 modules + 8 practical LLD problems)
4. Programming Languages (JS, TS, Java, Python, C++)
5. Frontend Development (HTML/CSS, JS, TS, Angular, React, RxJS, Ionic, Frontend Arch)
6. Backend Development (Node, Express, NestJS, Spring Boot, REST, Auth, Microservices, Security)
7. Database Management Systems (15 modules incl. SQL, ACID, MongoDB, Redis)
8. Operating Systems (11 modules)
9. Computer Networks (12 modules)
10. Software Engineering
11. DevOps and Cloud (Git/GitHub, Linux, Docker, K8s, CI/CD, Jenkins, GH Actions, AWS, Azure)
12. Interview Preparation

---

## 4. Testing & Verification Checklist

- **Frontend:** Unit tests (services, repositories, renderers), component tests, route guard tests, auth tests, responsive layout tests.
- **Backend / Security:** Firestore security rules tests across every collection, authorization & progress ownership tests, content validation & publication workflow tests.
- **Visualization Engine:** Initial state validation, event type/payload validation, play/pause/next/prev/reset/speed controls, malformed events, unsupported `schemaVersion` fallback.
- **Core E2E Scenarios (1–10):**
  - Admin creates category -> course -> modules/topics -> lessons/blocks -> visualization preview -> publishes -> student sees it immediately without redeploy -> student completes lesson -> admin publishes v2 without erasing student progress -> unauthorized student write is denied.
