# DOCUMENT 11 — API DESIGN FOR FUTURE NESTJS BACKEND

Use API versioning from the beginning.

**Base URL:** `/api/v1`

## Authentication

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

## Categories

- `GET /categories`
- `GET /categories/:slug`
- `POST /admin/categories`
- `PATCH /admin/categories/:id`
- `DELETE /admin/categories/:id`

## Courses

- `GET /courses`
- `GET /courses/:slug`
- `POST /admin/courses`
- `PATCH /admin/courses/:id`
- `POST /admin/courses/:id/publish`
- `POST /admin/courses/:id/unpublish`

## Modules

- `GET /courses/:id/modules`
- `POST /admin/courses/:id/modules`
- `PATCH /admin/modules/:id`

## Topics

- `GET /modules/:id/topics`
- `POST /admin/modules/:id/topics`
- `PATCH /admin/topics/:id`

## Lessons

- `GET /topics/:id/lessons`
- `GET /lessons/:id`
- `POST /admin/lessons`
- `PATCH /admin/lessons/:id`

## Visualizations

- `GET /visualizations/:id`
- `POST /admin/visualizations`
- `PATCH /admin/visualizations/:id`
- `POST /admin/visualizations/:id/validate`
- `POST /admin/visualizations/:id/publish`

## Quizzes

- `GET /lessons/:id/quizzes`
- `POST /admin/quizzes`
- `POST /quizzes/:id/attempts`

## Progress

- `GET /users/me/progress`
- `POST /users/me/progress`
- `GET /users/me/enrollments`

## Coding Practice

Future secure execution endpoints:

- `POST /submissions`
- `GET /submissions/:id`
- `GET /problems/:id`

> Coding submissions must be executed by isolated infrastructure, not inside the normal API server.
