# DOCUMENT 3 — DYNAMIC COURSE MANAGEMENT ENGINE

## 3.1 Most Important Architectural Requirement

The frontend must never contain hardcoded course content.

The frontend should only contain reusable components and renderers.

The backend must control:

- Course names
- Course descriptions
- Course categories
- Course levels
- Course ordering
- Module information
- Topic information
- Lesson content
- Quiz questions
- Practice problems
- Visualization configurations
- Publication status
- Learning paths

**Example:**

An administrator creates a new course named "Microservices with NestJS".

The administrator adds:

- 8 modules
- 30 topics
- 60 lessons
- 15 quizzes
- 10 architecture diagrams

After publishing, the new course must automatically appear in the web and mobile applications.

No frontend redeployment should be required.

## 3.2 Course Hierarchy

Use the following content hierarchy:

```text
Category
└── Course
    └── Section / Module
        └── Topic
            └── Lesson
                ├── Content Blocks
                ├── Visualizations
                ├── Quiz
                ├── Practice Problems
                ├── Interview Questions
                └── Resources
```

The hierarchy should support optional sections and flexible nesting where needed.

A lesson can belong to a topic, and a topic can belong to a module. Do not assume every future learning resource must follow exactly the same hierarchy.

## 3.3 Course Properties

Every course should support:

- Unique course ID
- Slug
- Title
- Short description
- Full description
- Category ID
- Thumbnail
- Banner
- Difficulty level
- Estimated duration
- Language
- Prerequisites
- Learning outcomes
- Author
- Tags
- Display order
- Featured status
- Free or premium access
- Publication status
- Version
- Created timestamp
- Updated timestamp

## 3.4 Course Status

Support:

- Draft
- In Review
- Approved
- Published
- Unpublished
- Archived

Only authorized users can publish content.

## 3.5 Course Versioning

Every published course should have a version.

When an administrator edits a published course:

- Do not immediately overwrite the published version.
- Create a draft revision.
- Allow preview.
- Validate the revision.
- Publish the new version.
- Preserve user progress against stable content IDs.

Do not delete completed lesson history just because a course is updated.
