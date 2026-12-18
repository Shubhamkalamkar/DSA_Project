# DOCUMENT 1 — PRODUCT VISION & REQUIREMENTS

## 1.1 Product Vision

AlgoVista is a comprehensive technical learning platform where users can learn programming, Data Structures and Algorithms, System Design, Low-Level Design, databases, computer science fundamentals, frameworks and other technical subjects.

The platform must support dynamic course creation and management through an Admin Panel.

The administrator should be able to introduce new courses, categories, modules, topics, lessons, quizzes, practice problems and visualizations without modifying or redeploying the frontend.

AlgoVista must be designed as a reusable learning platform rather than a website containing hardcoded DSA lessons.

## 1.2 Main Product Objectives

1. Provide structured technical learning paths.
2. Support unlimited course and category creation through the Admin Panel.
3. Explain difficult technical concepts using interactive visualizations.
4. Support DSA and coding problem visualization.
5. Support System Design architecture diagrams and request-flow simulations.
6. Provide quizzes, coding practice and interview questions.
7. Track individual learning progress.
8. Provide course bookmarks and learning history.
9. Allow administrators to manage all learning content.
10. Support web and mobile applications using the same content backend.
11. Allow future migration from Firebase to NestJS and PostgreSQL.

## 1.3 User Roles

### Student

- Browse categories and courses.
- Enroll in courses.
- Read lessons.
- Watch videos.
- Explore interactive visualizations.
- Attempt quizzes.
- Solve coding problems.
- Bookmark lessons.
- Track learning progress.
- View completed courses.

### Admin

- Create and manage categories.
- Create and manage courses.
- Create modules, topics and lessons.
- Add quizzes and practice problems.
- Create and edit visualizations.
- Preview course content.
- Publish and unpublish content.
- Manage users and learning content.
- View course analytics.

### Content Editor

- Create and edit course content.
- Upload learning resources.
- Create lessons and quizzes.
- Submit content for review.
- Cannot perform privileged account or security operations.

### Reviewer

- Review submitted courses and lessons.
- Approve or reject content.
- Provide feedback.
- Publish only if explicitly granted publishing permission.

> Use role-based access control. Never rely on a role value supplied by the frontend.
