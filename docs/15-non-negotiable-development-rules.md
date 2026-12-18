# DOCUMENT 15 — NON-NEGOTIABLE DEVELOPMENT RULES

1. Never hardcode courses, modules, topics or lessons in frontend components.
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
19. Support desktop, tablet and mobile layouts.
20. Build with future NestJS migration in mind.
21. Avoid unnecessary paid infrastructure in the initial version.
22. Do not implement fake payment verification or client-only premium access.
23. Do not mark a course published until validation passes.
24. Build automated tests for critical permissions and workflows.
