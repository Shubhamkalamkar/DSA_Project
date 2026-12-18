# DOCUMENT 10 — FRONTEND PROJECT STRUCTURE

Suggested Angular structure:

```text
src/
  app/
    core/
      auth/
      guards/
      interceptors/
      services/
      models/
      repositories/
      permissions/

    shared/
      components/
      directives/
      pipes/
      utilities/

    features/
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

    admin/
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
        array/
        linked-list/
        stack/
        queue/
        tree/
        graph/
        sorting/
        recursion/
        dp-table/
        architecture-diagram/
        request-flow/
        load-balancer/
        cache/
        database/
        message-queue/

    infrastructure/
      firebase/
      repositories/
      storage/

    app.routes.ts
    app.config.ts

  assets/
  environments/
```

## 10.1 Repository Abstraction

Create interfaces such as:

- `CategoryRepository`
- `CourseRepository`
- `ModuleRepository`
- `TopicRepository`
- `LessonRepository`
- `VisualizationRepository`
- `ProblemRepository`
- `QuizRepository`
- `ProgressRepository`
- `BookmarkRepository`

Implement Firebase repositories initially.

Components should depend on interfaces or application services, not directly on Firebase SDK calls.

This makes future migration to NestJS REST APIs significantly easier.

## 10.2 Dynamic Content Renderer

Create a `ContentBlockRenderer` that reads the block type and selects the appropriate renderer.

Example supported types:

- `richText`
- `code`
- `image`
- `video`
- `diagram`
- `visualization`
- `quiz`
- `flashcards`
- `comparisonTable`
- `callout`

Unknown block types should produce a graceful fallback instead of crashing the application.

Do not execute arbitrary HTML or JavaScript from Firestore.
