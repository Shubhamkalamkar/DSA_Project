# DOCUMENT 6 — ADMIN PANEL & COURSE BUILDER

## 6.1 Admin Dashboard

Dashboard cards:

- Total Categories
- Total Courses
- Published Courses
- Draft Courses
- Total Modules
- Total Lessons
- Total Problems
- Total Visualizations
- Total Students
- Active Students

Recent activity:

- Recently created courses
- Recently updated lessons
- Pending content reviews
- Recently published content

## 6.2 Admin Navigation

1. Dashboard
2. Categories
3. Courses
4. Modules
5. Topics
6. Lessons
7. Content Blocks
8. Visualizations
9. Coding Problems
10. Quizzes
11. Interview Questions
12. Media Library
13. User Management
14. Course Analytics
15. Audit Logs
16. Settings

## 6.3 Category Builder

Admin actions:

- Create category
- Edit category
- Upload icon
- Add description
- Set display order
- Publish/unpublish
- Archive category

## 6.4 Course Builder

Course creation workflow:

**Step 1: Basic information**

- Title
- Description
- Category
- Thumbnail
- Difficulty
- Duration
- Tags

**Step 2: Learning outcomes**

- What students will learn
- Prerequisites
- Recommended audience

**Step 3: Course structure**

- Create modules
- Add topics
- Arrange topics
- Add lessons

**Step 4: Learning content**

- Add content blocks
- Upload media
- Add code examples
- Add diagrams

**Step 5: Interactive content**

- Add visualizations
- Add quizzes
- Add coding problems
- Add interview questions

**Step 6: Preview**

- Preview desktop
- Preview tablet
- Preview mobile

**Step 7: Validation**

- Check missing content
- Check broken media
- Validate visualization events
- Validate navigation
- Check access settings

**Step 8: Publish**

## 6.5 Visualization Builder

The Admin Panel must include a reusable visualization editor.

Admin can:

- Select renderer type
- Define initial state
- Add events
- Configure event properties
- Add explanations
- Map code lines
- Preview the animation
- Save as draft
- Submit for review
- Publish

For complex System Design diagrams, provide a visual node-and-edge editor.

## 6.6 Admin Permissions

Example permission model:

**Super Admin:**

- Full access

**Content Admin:**

- Manage courses and lessons
- Manage visualizations
- Publish only if permission is granted

**Content Editor:**

- Create and edit drafts
- Submit for review

**Reviewer:**

- Approve or reject submissions

All privileged operations must be authenticated, authorized and audited.
