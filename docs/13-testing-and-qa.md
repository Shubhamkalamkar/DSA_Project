# DOCUMENT 13 — TESTING & QUALITY ASSURANCE

## 13.1 Frontend Testing

- Unit tests for services.
- Unit tests for repositories.
- Renderer tests.
- Component tests.
- Route guard tests.
- Authentication tests.
- Responsive layout tests.

## 13.2 Backend Testing

- Firestore rules tests.
- Authorization tests.
- Content validation tests.
- Repository integration tests.
- Publication workflow tests.
- Progress ownership tests.

## 13.3 Visualization Testing

- Validate initial state.
- Validate event types.
- Validate event payloads.
- Test next/previous.
- Test reset.
- Test pause and resume.
- Test speed control.
- Test malformed event handling.
- Test unsupported schema versions.

## 13.4 End-to-End Scenarios

- **Scenario 1:** Admin creates a new category.
- **Scenario 2:** Admin creates a new course.
- **Scenario 3:** Admin adds modules and topics.
- **Scenario 4:** Admin adds lessons and content blocks.
- **Scenario 5:** Admin adds a visualization and previews it.
- **Scenario 6:** Admin publishes the course.
- **Scenario 7:** Student opens the app and sees the newly published course.
- **Scenario 8:** Student completes a lesson and progress is saved.
- **Scenario 9:** Admin updates a lesson and publishes a new version without destroying student progress.
- **Scenario 10:** Unauthorized student attempts to modify course content and is denied.
