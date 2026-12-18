# DOCUMENT 9 — FIRESTORE DATABASE DESIGN

Firestore is a NoSQL document database. Design collections and documents for the actual query patterns instead of copying a relational SQL schema directly.

## 9.1 Collections

### `categories/{categoryId}`

Fields:

- `name`
- `slug`
- `description`
- `icon`
- `thumbnail`
- `displayOrder`
- `status`
- `createdAt`
- `updatedAt`

### `courses/{courseId}`

Fields:

- `title`
- `slug`
- `description`
- `categoryId`
- `thumbnail`
- `banner`
- `difficulty`
- `estimatedMinutes`
- `learningOutcomes`
- `prerequisites`
- `tags`
- `displayOrder`
- `featured`
- `accessType`
- `status`
- `version`
- `createdAt`
- `updatedAt`
- `createdBy`
- `publishedAt`

### `courses/{courseId}/modules/{moduleId}`

Fields:

- `title`
- `description`
- `displayOrder`
- `status`
- `createdAt`
- `updatedAt`

### `modules/{moduleId}/topics/{topicId}`

> Alternatively, use a top-level `topics` collection with `moduleId` and `courseId` for cross-course queries. Choose one canonical strategy and document it; avoid maintaining duplicate writable copies.

Fields:

- `title`
- `description`
- `displayOrder`
- `status`

### `lessons/{lessonId}`

Fields:

- `courseId`
- `moduleId`
- `topicId`
- `title`
- `slug`
- `description`
- `contentBlocks`
- `estimatedMinutes`
- `displayOrder`
- `status`
- `version`
- `createdAt`
- `updatedAt`

> For large lessons, store content blocks in separate documents or paginated subcollections instead of exceeding Firestore document limits.

### `visualizations/{visualizationId}`

Fields:

- `courseId`
- `topicId`
- `lessonId`
- `title`
- `rendererType`
- `schemaVersion`
- `initialState`
- `events`
- `explanation`
- `status`
- `version`
- `createdAt`
- `updatedAt`

> For large event traces, store event chunks separately.

### `quizzes/{quizId}`

Fields:

- `courseId`
- `topicId`
- `lessonId`
- `title`
- `description`
- `questionCount`
- `status`

### `questions/{questionId}`

Fields:

- `quizId`
- `type`
- `question`
- `options`
- `explanation`
- `difficulty`
- `displayOrder`

> Do not expose private answer keys or premium answer content through publicly readable documents.

### `problems/{problemId}`

Fields:

- `title`
- `slug`
- `description`
- `difficulty`
- `tags`
- `constraints`
- `examples`
- `supportedLanguages`
- `visualizationIds`
- `status`

### `userProfiles/{userId}`

Fields:

- `displayName`
- `photoURL`
- `createdAt`
- `updatedAt`
- `preferences`

### `userEnrollments/{enrollmentId}`

Fields:

- `userId`
- `courseId`
- `enrolledAt`
- `status`

### `userProgress/{progressId}`

Fields:

- `userId`
- `courseId`
- `moduleId`
- `topicId`
- `lessonId`
- `completionStatus`
- `completedAt`
- `lastAccessedAt`

### `bookmarks/{bookmarkId}`

Fields:

- `userId`
- `contentType`
- `contentId`
- `createdAt`

### `auditLogs/{logId}`

Fields:

- `actorId`
- `action`
- `entityType`
- `entityId`
- `timestamp`
- `metadata`

> Audit logs should be append-only for normal administrative workflows.

## 9.2 Firestore Data Design Rules

- Use stable IDs rather than array indexes.
- Avoid very large arrays in documents.
- Paginate course listings and lesson lists.
- Define composite indexes for real queries.
- Store timestamps consistently.
- Use server timestamps for trusted operations.
- Avoid duplicate writable content.
- Keep private and public content separate.
- Validate all incoming content.
- Define explicit data retention policies.

## 9.3 Firebase Security

Security requirements:

- Default-deny Firestore rules.
- Users can only update their own permitted profile fields.
- Users cannot change their own admin role.
- Students cannot write course content.
- Only authorized admins can publish.
- Private quiz answers must not be publicly readable.
- Hidden coding test cases must never be exposed.
- Subscription entitlement must not be client-writable.
- Validate ownership and access on every protected operation.
- Use Firebase App Check as an additional protection, not a replacement for authorization.

The final Firestore rules must be written and tested against every collection. Any illustrative rules in planning documents are not production-ready by default.

## 9.4 Firebase Cost Considerations

Start with Firebase's available no-cost quotas, but monitor reads, writes, storage, bandwidth and authentication usage.

Some services, including Cloud Functions and other Google Cloud integrations, can require a billing-enabled plan.

Do not assume all backend functionality will remain free at every usage level.

Create cost monitoring and usage alerts before public launch.
