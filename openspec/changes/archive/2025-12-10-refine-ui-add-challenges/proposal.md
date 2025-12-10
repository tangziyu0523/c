# Proposal: Refine UI and Add Challenges

## Context
The user has feedback that the current UI is "too ugly" and needs to be more "modern and minimalist" while retaining the ink-wash aesthetic. Additionally, the lesson navigation is broken ("cannot be opened normally"), and a new "Challenge Module" with 30 graded questions is requested.

## Goal
1.  **UI Overhaul**: Modernize the visual style (cleaner typography, better spacing, subtle ink effects instead of heavy textures) to achieve a "Minimalist Ink Modern" look.
2.  **Bug Fix**: Fix the lesson navigation/rendering issue in `App.tsx` / `Sidebar.tsx`.
3.  **New Feature**: Implement a "Challenge Bank" with 30 progressively harder C programming problems.

## Scope
-   **Visuals**:
    -   Replace heavy texture backgrounds with subtle CSS patterns or cleaner colors.
    -   Improve `InkCard` and `InkButton` to be more sleek (less irregular borders, more refined shadows).
    -   Update typography to balance readability (sans-serif/serif mix) with style (calligraphy headings).
-   **Bug Fixes**:
    -   Ensure clicking sidebar items correctly updates the main view.
    -   Verify `store.ts` logic for lesson selection.
-   **Content**:
    -   Add `src/data/challenges.ts` with 30 questions.
    -   Create a new `ChallengeView` component.
    -   Add "Challenge" tab/link in the Sidebar.

## Risks
-   **Subjectivity**: "Ugly" is subjective; we will aim for a high-contrast, clean, "Apple meets Zen" aesthetic.
-   **Content Volume**: Generating 30 high-quality C questions requires careful curation.

## Alternatives
-   **Complete Redesign**: Abandoning the Ink theme entirely (User likely still wants the theme, just refined).
-   **External Platform**: Using LeetCode API (too complex, sticking to local data).
