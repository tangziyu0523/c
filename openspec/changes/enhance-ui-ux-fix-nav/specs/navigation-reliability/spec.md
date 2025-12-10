# Navigation Reliability Spec

## Problem
The user reported that navigation buttons ("Previous Lesson", "Next Lesson") might be broken or unreliable. We need to ensure that clicking these buttons correctly navigates to the target lesson and handles edge cases (first/last lesson) gracefully.

## Requirements
1.  **Button Functionality**:
    - The "Next Lesson" button must navigate to the logically next lesson in the curriculum (spanning across modules if necessary).
    - The "Previous Lesson" button must navigate to the previous lesson.
    - Buttons should be disabled or hidden if there is no next/previous lesson.

2.  **Data Validation**:
    - Ensure that the target lesson ID exists in the `lessonsData` before attempting navigation.
    - If a target lesson is not found (broken link), show a user-friendly error message (e.g., toast or alert) instead of crashing or doing nothing.

3.  **Visual Feedback**:
    - Add tooltips or labels indicating the title of the next/previous lesson.

## Technical Implementation
1.  **Modify `src/App.tsx`**:
    - Use `findNextLesson` and `findPrevLesson` from `src/utils/navigation.ts`.
    - In `handlePrevLesson` and `handleNextLesson`:
        - Check if the result is valid.
        - Verify existence of the lesson in `lessonsData` (optional, but good safety).
        - Call `setCurrentLesson(moduleId, lessonId)`.
    - Update button UI state based on availability of next/prev lesson.

2.  **Error Handling**:
    - Introduce a simple toast notification system or use `alert` fallback for "Content load failed" if a lesson ID is invalid.

## Verification
- Click "Next" through all lessons in a module.
- Click "Next" at the end of a module -> should jump to start of next module.
- Click "Prev" at start of a module -> should jump to end of prev module.
- Click "Prev" at very start -> button disabled.
- Click "Next" at very end -> button disabled.
