# DOCUMENT 8 — TECHNICAL ARCHITECTURE

## 8.1 Initial Technology Stack

**Frontend:**

- Angular
- TypeScript
- Ionic
- Capacitor
- RxJS

**Backend:**

- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- Firebase Hosting
- Firebase App Check
- Firebase Cloud Messaging where needed

**Development:**

- Git
- GitHub
- ESLint
- Prettier
- Angular testing tools
- CI/CD

**Future:**

- NestJS
- PostgreSQL
- Redis
- Object Storage
- Secure code execution workers

## 8.2 Architecture Principles

1. Feature-based frontend architecture.
2. Repository abstraction.
3. Backend-driven course content.
4. Reusable renderers.
5. Strong TypeScript types.
6. No direct Firebase SDK calls inside UI components.
7. Centralized authentication.
8. Role-based access control.
9. Schema validation.
10. Stable content identifiers.
11. Versioned content.
12. Offline-friendly mobile experience where practical.

## 8.3 High-Level Architecture

```text
Admin Panel
     |
     v
Content Management Services
     |
     v
Firebase Authentication + Firestore + Storage
     |
     v
Repository / Data Access Layer
     |
     v
Dynamic Content Engine
     |
     +-----------------------+
     |                       |
     v                       v
Angular Web App        Ionic Mobile App
     |                       |
     v                       v
Lesson Renderer        Lesson Renderer
     |                       |
     v                       v
Visualization Engine and Progress Tracking
```

The web and mobile applications must share the same business logic and content models wherever practical.
