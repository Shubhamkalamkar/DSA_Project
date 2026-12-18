# AGENTS.md — AlgoVista AI Agent Quick-Start Guide

> Read this file first before planning, scaffolding, or editing code in this repository.

## 1. What Is AlgoVista?

**AlgoVista** (*"Understand Concepts. Visualize Systems. Master Interviews."*) is a **multi-course, backend-driven technical learning and interview preparation platform** (Web, Android, iOS).

It is **NOT** a hardcoded DSA/System Design website. It is a **generic, reusable learning engine** where admins dynamically create and publish categories, courses, modules, topics, lessons, quizzes, practice problems, and interactive visualizations via an **Admin CMS**, without frontend code changes or redeployment.

- **Three Core Pillars:** `LEARN` (structured courses & lessons) · `VISUALIZE` (reusable DSA, System Design & LLD visualizers) · `PRACTICE` (coding problems, quizzes & interview questions).
- **Current Repository State:** **Phases 1–11 complete** (Project Foundation, Authentication & RBAC, Dynamic Content Backend & Seed Catalog, Student Course Experience & Safe Lesson Renderer, Admin CMS with Versioning & Audit Logs, Universal Visualization Engine, System Design & DSA Seed Content, Quizzes/Practice/Progress/Bookmarks, Mobile UX & Offline Caching, App Check hook, Hardened Security Rules, Pagination, Accessibility, & GitHub Actions CI workflow) — passing `ng build`, `npm run test:rules` (3 checks), and `ng test` (25 test files, 51 tests). Remaining: **Phase 12 (Live Firebase Production Credentials, App Signing & Store/Hosting Deployment)** and **Phase 13 (NestJS + PostgreSQL + Isolated Code Execution Workers)**.

---

## 2. Tech Stack & Target Architecture

| Layer | Initial Stack | Future Stack |
|---|---|---|
| **Frontend** | Angular + TypeScript + Ionic + Capacitor + RxJS | Same (shared business logic across Web, Android, iOS) |
| **Backend / BaaS** | Firebase (Auth, Cloud Firestore, Storage, Hosting, App Check, FCM) | NestJS (`/api/v1`) + PostgreSQL + Redis + Object Storage + Isolated Code Execution Workers |
| **Tooling** | Git, GitHub, ESLint, Prettier, Angular Testing Tools, CI/CD | — |

---

## 3. Five Foundational Architecture Decisions

1. **Generic Course Engine:** Do NOT build separate apps or hardcoded flows for DSA vs System Design. Everything runs on one dynamic engine.
2. **Admin CMS Is First-Class:** Include the Admin Panel from the initial architecture, not as an afterthought.
3. **Firebase-First, NestJS-Ready:** UI components and feature services MUST depend on **Repository Interfaces** (`src/app/core/repositories/`), never on direct Firebase SDK calls. Firebase implementations live in `src/app/infrastructure/firebase/` and `src/app/infrastructure/repositories/`.
4. **Reusable Visualization Engine:** Build generic, schema-driven renderers (`schemaVersion`, `rendererType`, `initialState`, `events`) and a generic node-and-edge diagram renderer—never one-off components per lesson.
5. **Content vs. Code Separation:** Admins add/edit content in the backend; developers only ship new code when introducing a brand-new renderer type or app capability.

**Recommended Build Sequence:** Build **Course Management Engine + Admin CMS + Dynamic Lesson Renderer** first, then populate DSA and System Design seed content.

---

## 4. Non-Negotiable Rules (Hard Constraints)

- **Zero hardcoded content:** Never hardcode courses, modules, topics, or lessons in frontend components.
- **Role & entitlement security:** Never trust client-supplied roles or subscription flags. Enforce default-deny Firestore security rules; keep quiz answers and hidden coding test cases private.
- **Safe content rendering:** Never execute or inject arbitrary HTML or JavaScript from Firestore. Unknown content block types must render a graceful fallback.
- **Safe code execution:** Never use `eval` or `Function` in the browser, and never run untrusted user code inside Firebase or the main API process. Use isolated sandboxed workers (Phase 13 / separate infra).
- **Content versioning & stable IDs:** Never overwrite a live published course directly; create draft revisions, validate before publishing, and preserve student progress against stable content IDs.
- **Auditability:** Log privileged admin actions (`auditLogs`, append-only).

---

## 5. Where to Read Next

- **AI-Optimized Deep Dives (`docs/ai/`):**
  - [docs/ai/README.md](./docs/ai/README.md) — Agent reading map & task-specific lookup guide
  - [docs/ai/ARCHITECTURE_AND_RULES.md](./docs/ai/ARCHITECTURE_AND_RULES.md) — Layering, RBAC, security & all 24 invariants
  - [docs/ai/DATA_MODELS_AND_SCHEMAS.md](./docs/ai/DATA_MODELS_AND_SCHEMAS.md) — Firestore collections, content blocks, visualization schemas & future NestJS endpoints
  - [docs/ai/BUILD_PHASES_AND_CONVENTIONS.md](./docs/ai/BUILD_PHASES_AND_CONVENTIONS.md) — Folder layout, Phase 1–13 roadmap & testing requirements
- **Full Product & Technical Specs (`docs/`):**
  - [docs/README.md](./docs/README.md) — Full index of Documents 1–16
