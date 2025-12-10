# Tasks: Refine UI & Add Challenges

1.  **UI Modernization (The "Ugly" Fix)**
    - [x] Update `tailwind.config.js` with new "Zen Modern" color palette.
    - [x] Refactor `AppShell` and `Sidebar` to remove heavy textures and improve spacing.
    - [x] Update `InkCard` to be cleaner (remove border, add soft shadow).
    - [x] Switch body font to Sans-Serif (Inter/System), keeping Calligraphy for headers only.

2.  **Navigation Repair**
    - [x] Refactor `store.ts` to support `view` state (Lesson vs Challenge).
    - [x] Fix `Sidebar` selection logic to correctly update the main view.
    - [x] Ensure `App.tsx` correctly renders the selected content.

3.  **Challenge Module Core**
    - [x] Create `src/data/challenges.ts` with 30 C problems (10 Easy, 10 Medium, 10 Hard).
    - [x] Create `ChallengeList` component (Grid view of challenges).
    - [x] Create `ChallengeWorkspace` component (Editor + Test Runner).

4.  **Integration**
    - [x] Add "Challenge Dojo" link to `Sidebar`.
    - [x] Implement switching between "Curriculum" and "Challenges".
    - [x] Verify that all 30 challenges render and can be "attempted" (simulated run).
