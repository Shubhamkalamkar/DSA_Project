# AI Agent Documentation Map (`docs/ai/`)

This directory contains **condensed, high-signal context files** designed so any AI coding agent can immediately understand AlgoVista's architecture, data contracts, security boundaries, and build plan without reading all 16 full specification files up front.

## Instant Orientation (Read Order)

1. **[AGENTS.md](../../AGENTS.md)** — 60-second project brief, stack, 5 core decisions, and hard rules.
2. **[ARCHITECTURE_AND_RULES.md](./ARCHITECTURE_AND_RULES.md)** — Frontend/backend boundaries, RBAC roles, repository abstraction, and the 24 non-negotiable rules.
3. **[DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md)** — Firestore collections, content hierarchy, dynamic content blocks, visualization JSON schemas, and future `/api/v1` endpoints.
4. **[BUILD_PHASES_AND_CONVENTIONS.md](./BUILD_PHASES_AND_CONVENTIONS.md)** — Angular/Ionic directory tree, Phase 1–13 execution roadmap, and testing matrix.

## Task-to-Doc Routing Table

| If your task involves... | Read AI summary | Read full spec |
|---|---|---|
| Product scope, roles, or course catalog | [ARCHITECTURE_AND_RULES.md](./ARCHITECTURE_AND_RULES.md) | [Doc 01](../01-product-vision-and-requirements.md), [Doc 02](../02-complete-course-catalog.md) |
| Course hierarchy, status, or versioning | [DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md) | [Doc 03](../03-dynamic-course-management-engine.md), [Doc 12](../12-content-governance-and-publishing.md) |
| Lesson player or dynamic content blocks | [DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md) | [Doc 04](../04-lesson-content-engine.md), [Doc 10](../10-frontend-project-structure.md) |
| DSA / System Design / LLD visualizers | [DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md) | [Doc 05](../05-universal-visualization-engine.md) |
| Admin CMS & Course/Visualization builders | [BUILD_PHASES_AND_CONVENTIONS.md](./BUILD_PHASES_AND_CONVENTIONS.md) | [Doc 06](../06-admin-panel-and-course-builder.md) |
| Student screens, dashboard, progress | [BUILD_PHASES_AND_CONVENTIONS.md](./BUILD_PHASES_AND_CONVENTIONS.md) | [Doc 07](../07-user-learning-experience.md) |
| Firestore collections, indexes, security | [DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md) | [Doc 09](../09-firestore-database-design.md) |
| Angular project structure & repositories | [BUILD_PHASES_AND_CONVENTIONS.md](./BUILD_PHASES_AND_CONVENTIONS.md) | [Doc 08](../08-technical-architecture.md), [Doc 10](../10-frontend-project-structure.md) |
| Future NestJS API design | [DATA_MODELS_AND_SCHEMAS.md](./DATA_MODELS_AND_SCHEMAS.md) | [Doc 11](../11-api-design-nestjs.md) |
| Testing, QA & E2E acceptance scenarios | [BUILD_PHASES_AND_CONVENTIONS.md](./BUILD_PHASES_AND_CONVENTIONS.md) | [Doc 13](../13-testing-and-qa.md) |
| Project roadmap & non-negotiable rules | [ARCHITECTURE_AND_RULES.md](./ARCHITECTURE_AND_RULES.md) | [Doc 14](../14-development-roadmap.md), [Doc 15](../15-non-negotiable-development-rules.md) |
