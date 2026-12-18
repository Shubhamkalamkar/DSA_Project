# Architecture & Rules Reference for AI Agents

## 1. High-Level Data Flow

```text
Admin Panel (CMS)
      |
      v
Content Management Services (Validation + Versioning + Audit Logging)
      |
      v
Firebase Auth + Cloud Firestore + Firebase Storage (+ App Check)
      |
      v
Repository / Data Access Layer (Interfaces in core/repositories -> Firebase impl in infrastructure/)
      |
      v
Dynamic Content Engine
      |
      +---------------------------+
      |                           |
      v                           v
Angular Web App            Ionic + Capacitor Mobile App
      |                           |
      v                           v
Dynamic Lesson Renderer + Universal Visualization Engine + Progress Tracker
```

## 2. Architectural Principles (Enforce in Every PR)

1. Feature-based Angular architecture (`core/`, `shared/`, `features/`, `admin/`, `visualization-engine/`, `infrastructure/`).
2. **Repository abstraction:** Components and feature services inject repository interfaces (`CourseRepository`, `LessonRepository`, etc.) — **never** import or call Firebase SDKs directly inside UI components.
3. **100% backend-driven content:** Course titles, descriptions, ordering, modules, topics, lessons, blocks, quizzes, problems, visualizations, and publication status come from the backend.
4. **Shared business logic:** Web and Ionic mobile share models, services, and renderers wherever practical.
5. **Strong TypeScript types** + runtime schema validation before saving/publishing.
6. **Stable IDs + versioned content:** Never tie student progress to array indices or mutable slugs; preserve progress across course revisions.

## 3. Role-Based Access Control (RBAC)

| Role | Capabilities | Restrictions |
|---|---|---|
| **Student** | Browse/enroll in published courses, read lessons, watch videos, use visualizers, attempt quizzes, solve problems, bookmark, track progress | Cannot write course content, change roles, or access hidden answers/tests |
| **Content Editor** | Create/edit drafts, upload resources, create lessons/quizzes, submit for review | Cannot publish directly or perform privileged account/security operations |
| **Reviewer** | Review submissions, approve/reject with feedback | Can publish only if explicitly granted publishing permission |
| **Content Admin** | Manage courses, lessons, visualizations | Publishes only if permission is granted |
| **Super Admin** | Full administrative access | All privileged actions must be authenticated, authorized, and audited |

## 4. Publishing Governance Workflow

```text
Draft -> Editor Review -> Reviewer Approval -> Automated Validation -> Preview (Desktop/Tablet/Mobile) -> Published
```

- Rejected items return to `Draft` with reviewer feedback.
- Supported statuses: `Draft`, `In Review`, `Approved`, `Published`, `Unpublished`, `Archived`.
- Editing an already `Published` course creates a **draft revision** rather than overwriting live content.

## 5. Security & Safety Invariants

- **Default-deny Firestore Rules:** Every collection must have explicit rules and automated rules tests.
- **Zero client trust:** Never trust frontend-supplied role claims or subscription/entitlement status.
- **Private separation:** Keep quiz answer keys, premium answers, and hidden coding test cases out of publicly readable documents.
- **No XSS / code injection:** Never render arbitrary HTML or execute arbitrary JS stored in Firestore.
- **No unsafe code execution:** Never use `eval` or `Function` in the browser; never run arbitrary user code inside Firebase or the NestJS API process.
- **App Check:** Use Firebase App Check as defense-in-depth, never as a replacement for authorization.
- **Append-only `auditLogs`:** Record actor, action, entity type/ID, timestamp, and metadata for admin operations.
- **Cost awareness:** Monitor Firestore reads/writes, Storage, Auth, and Cloud Functions billing quotas before public launch.

## 6. All 24 Non-Negotiable Rules (Checklist)

1. Never hardcode courses, modules, topics, or lessons in frontend components.
2. All course content must be backend-driven.
3. Admin must be able to create new categories and courses.
4. New content must appear without frontend redeployment.
5. Use reusable lesson content renderers.
6. Use reusable visualization renderers.
7. Use stable IDs for all learning resources.
8. Use schema versions for visualizations and content formats.
9. Validate all content before publishing.
10. Keep draft and published versions separate.
11. Preserve student progress across content revisions.
12. Do not expose hidden coding tests.
13. Do not trust client-side roles or subscription status.
14. Never run untrusted code using browser `eval` or `Function`.
15. Do not execute arbitrary user code in Firebase or the API process.
16. Use restrictive Firestore security rules.
17. Keep administrative actions auditable.
18. Do not use arbitrary HTML or JavaScript from the database.
19. Support desktop, tablet, and mobile layouts.
20. Build with future NestJS migration in mind.
21. Avoid unnecessary paid infrastructure in the initial version.
22. Do not implement fake payment verification or client-only premium access.
23. Do not mark a course published until validation passes.
24. Build automated tests for critical permissions and workflows.
