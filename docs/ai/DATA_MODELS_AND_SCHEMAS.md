# Data Models, Schemas & API Contracts for AI Agents

## 1. Content Hierarchy

```text
Category
└── Course
    └── Section / Module
        └── Topic
            └── Lesson
                ├── Content Blocks (ordered, drag-and-drop)
                ├── Visualizations
                ├── Quiz
                ├── Practice Problems
                ├── Interview Questions
                └── Resources
```

> Note: Support optional sections and flexible nesting; do not couple every future resource rigidly to a fixed depth.

---

## 2. Firestore Collections Overview

| Collection Path | Key Fields | Notes |
|---|---|---|
| `categories/{categoryId}` | `name`, `slug`, `description`, `icon`, `thumbnail`, `displayOrder`, `status`, `createdAt`, `updatedAt` | Initial 12 categories are seed data; dynamically extensible |
| `courses/{courseId}` | `title`, `slug`, `description`, `categoryId`, `thumbnail`, `banner`, `difficulty`, `estimatedMinutes`, `learningOutcomes`, `prerequisites`, `tags`, `displayOrder`, `featured`, `accessType`, `status`, `version`, `createdAt`, `updatedAt`, `createdBy`, `publishedAt` | Also supports short/full description, language, author in full course properties |
| `courses/{courseId}/modules/{moduleId}` | `title`, `description`, `displayOrder`, `status`, `createdAt`, `updatedAt` | Subcollection under course |
| `modules/{moduleId}/topics/{topicId}` | `title`, `description`, `displayOrder`, `status` | Pick **one** canonical strategy (subcollection vs top-level `topics` with `moduleId` & `courseId`)—never keep duplicate writable copies |
| `lessons/{lessonId}` | `courseId`, `moduleId`, `topicId`, `title`, `slug`, `description`, `contentBlocks`, `estimatedMinutes`, `displayOrder`, `status`, `version`, `createdAt`, `updatedAt` | Move large `contentBlocks` to separate docs/paginated subcollections to respect Firestore doc size limits |
| `visualizations/{visualizationId}` | `courseId`, `topicId`, `lessonId`, `title`, `rendererType`, `schemaVersion`, `initialState`, `events`, `explanation`, `status`, `version`, `createdAt`, `updatedAt` | Store large event traces as separate event chunks |
| `quizzes/{quizId}` | `courseId`, `topicId`, `lessonId`, `title`, `description`, `questionCount`, `status` | Metadata |
| `questions/{questionId}` | `quizId`, `type`, `question`, `options`, `explanation`, `difficulty`, `displayOrder` | Keep private answer keys/premium solutions out of public docs |
| `problems/{problemId}` | `title`, `slug`, `description`, `difficulty`, `tags`, `constraints`, `examples`, `supportedLanguages`, `visualizationIds`, `status` | Hidden test cases must remain private |
| `userProfiles/{userId}` | `displayName`, `photoURL`, `createdAt`, `updatedAt`, `preferences` | Users can only update permitted profile fields (never roles) |
| `userEnrollments/{enrollmentId}` | `userId`, `courseId`, `enrolledAt`, `status` | Tracks course enrollment |
| `userProgress/{progressId}` | `userId`, `courseId`, `moduleId`, `topicId`, `lessonId`, `completionStatus`, `completedAt`, `lastAccessedAt` | Keyed by stable content IDs |
| `bookmarks/{bookmarkId}` | `userId`, `contentType`, `contentId`, `createdAt` | User bookmarks |
| `auditLogs/{logId}` | `actorId`, `action`, `entityType`, `entityId`, `timestamp`, `metadata` | Append-only for normal admin workflows |

**Firestore Rules of Thumb:** Paginate listings, define composite indexes for real queries, use server timestamps for trusted ops, avoid large unbounded arrays.

---

## 3. Dynamic Lesson Content Block Types

Supported block types in `ContentBlockRenderer`:
- Core text/media: `Heading`, `Paragraph`, `Rich Text` (`richText`), `Code Block` (`code`), `Image` (`image`), `Video` (`video`), `Callout / Important Note` (`callout`), `Comparison Table` (`comparisonTable`), `Step-by-Step Explanation`, `External Resource`.
- Interactive/learning: `Diagram` (`diagram`), `Architecture Diagram`, `Interactive Visualization` (`visualization`), `Quiz` (`quiz`), `Flashcards` (`flashcards`), `Key Takeaways`, `Interview Questions`, `Practice Problem`.
- **Fallback rule:** Unknown block types must render a safe fallback component without crashing.

---

## 4. Universal Visualization Schemas

### A. Step-Event Schema (DSA & Execution Traces)

```json
{
  "schemaVersion": 1,
  "rendererType": "array",
  "initialState": {
    "items": [10, 20, 30, 40]
  },
  "events": [
    {
      "id": "step-1",
      "type": "compare",
      "indices": [0, 1],
      "explanation": "Compare the first two values."
    },
    {
      "id": "step-2",
      "type": "swap",
      "indices": [0, 1],
      "explanation": "Swap the values."
    }
  ]
}
```

Each renderer must define: `supportedEventTypes`, input validation, state transition logic, play/pause/next/prev/reset/speed/timeline support, code line highlighting, error handling, and `schemaVersion`.

### B. Node-and-Edge Architecture Diagram Schema (System Design / LLD)

- Validated JSON node/edge format (no raw HTML/JS).
- Example nodes: `Browser`, `Mobile Client`, `API Gateway`, `Load Balancer`, `Application Server`, `Redis`, `Database`, `Kafka`, `External Services`.
- Example edges: `HTTP request`, `Response`, `Event`, `Database query`, `Cache lookup`, `Message delivery`.
- Capabilities: labels, directional arrows, node grouping, request-path highlighting, animated request movement, component explanations, zoom & pan.

---

## 5. Future NestJS REST API Surface (`/api/v1`)

- **Auth:** `POST /auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`
- **Categories:** `GET /categories`, `GET /categories/:slug`, `POST /admin/categories`, `PATCH /admin/categories/:id`, `DELETE /admin/categories/:id`
- **Courses:** `GET /courses`, `GET /courses/:slug`, `POST /admin/courses`, `PATCH /admin/courses/:id`, `POST /admin/courses/:id/publish`, `POST /admin/courses/:id/unpublish`
- **Modules/Topics/Lessons:** `GET /courses/:id/modules`, `POST /admin/courses/:id/modules`, `PATCH /admin/modules/:id`, `GET /modules/:id/topics`, `POST /admin/modules/:id/topics`, `PATCH /admin/topics/:id`, `GET /topics/:id/lessons`, `GET /lessons/:id`, `POST /admin/lessons`, `PATCH /admin/lessons/:id`
- **Visualizations:** `GET /visualizations/:id`, `POST /admin/visualizations`, `PATCH /admin/visualizations/:id`, `POST /admin/visualizations/:id/validate`, `POST /admin/visualizations/:id/publish`
- **Quizzes & Progress:** `GET /lessons/:id/quizzes`, `POST /admin/quizzes`, `POST /quizzes/:id/attempts`, `GET /users/me/progress`, `POST /users/me/progress`, `GET /users/me/enrollments`
- **Coding Practice (isolated execution infra):** `POST /submissions`, `GET /submissions/:id`, `GET /problems/:id`
