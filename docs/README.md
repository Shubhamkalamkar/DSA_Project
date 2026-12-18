# AlgoVista — Complete Product & Technical Documentation

**Product:** AlgoVista  
**Tagline:** Understand Concepts. Visualize Systems. Master Interviews.  
**Platforms:** Web, Android, iOS  
**Frontend:** Angular + Ionic + Capacitor  
**Initial Backend:** Firebase  
**Future Backend:** NestJS + PostgreSQL  
**Initial Languages:** JavaScript, Python, Java, C++  
**Product Type:** Multi-course technical learning and interview preparation platform

---

## AI Agent Documentation

Any AI coding agent working in this repository should start with:

- **[AGENTS.md](../AGENTS.md)** — Root-level AI agent brief (stack, 5 architecture decisions, hard rules)
- **[docs/ai/README.md](./ai/README.md)** — Condensed AI reference pack ([Architecture & Rules](./ai/ARCHITECTURE_AND_RULES.md), [Data Models & Schemas](./ai/DATA_MODELS_AND_SCHEMAS.md), [Build Phases & Conventions](./ai/BUILD_PHASES_AND_CONVENTIONS.md))

---

## Documentation Index

1. [Document 1 — Product Vision & Requirements](./01-product-vision-and-requirements.md)
2. [Document 2 — Complete Course Catalog](./02-complete-course-catalog.md)
3. [Document 3 — Dynamic Course Management Engine](./03-dynamic-course-management-engine.md)
4. [Document 4 — Lesson Content Engine](./04-lesson-content-engine.md)
5. [Document 5 — Universal Visualization Engine](./05-universal-visualization-engine.md)
6. [Document 6 — Admin Panel & Course Builder](./06-admin-panel-and-course-builder.md)
7. [Document 7 — User Learning Experience](./07-user-learning-experience.md)
8. [Document 8 — Technical Architecture](./08-technical-architecture.md)
9. [Document 9 — Firestore Database Design](./09-firestore-database-design.md)
10. [Document 10 — Frontend Project Structure](./10-frontend-project-structure.md)
11. [Document 11 — API Design for Future NestJS Backend](./11-api-design-nestjs.md)
12. [Document 12 — Content Governance & Publishing](./12-content-governance-and-publishing.md)
13. [Document 13 — Testing & Quality Assurance](./13-testing-and-qa.md)
14. [Document 14 — Development Roadmap](./14-development-roadmap.md)
15. [Document 15 — Non-Negotiable Development Rules](./15-non-negotiable-development-rules.md)
16. [Document 16 — Final Product Definition](./16-final-product-definition.md)

---

## 5 Important Architecture Decisions (Before Starting Development)

1. **Course engine generic rahega:** DSA aur System Design ke liye alag-alag course applications nahi banani.
2. **Admin CMS first-class feature hoga:** Admin Panel ko baad mein add nahi karna; initial architecture se hi include karna.
3. **Firebase-first, NestJS-ready:** Abhi unnecessary server expense nahi, lekin repository abstraction se future migration possible.
4. **Visualization engine reusable hoga:** Naye lessons ke liye existing renderers reuse honge.
5. **Content aur code alag rahenge:** Admin backend se content add kar sakega, lekin bilkul naya visualization renderer ya application functionality add karne ke liye development required hoga.

### Recommended Execution Order

Pehle **Course Management Engine + Admin CMS + Lesson Renderer** complete karein. Uske baad **DSA aur System Design** ka content add karein. Isse platform ka foundation sahi banega aur future mein naye courses add karna kaafi easy hoga.
