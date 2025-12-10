# Proposal: Navigation Fix, I18n, and Dark Mode

## Context
The user reports that the "Next Lesson" and "Previous Lesson" buttons are broken (unusable). Additionally, there is a request to support full Chinese/English bilingual switching and a Dark/Light mode toggle.

## Goal
1.  **Fix Navigation**: Ensure "Previous Lesson" and "Next Lesson" buttons correctly transition between lessons across modules.
2.  **Internationalization (i18n)**: Implement a translation system to toggle all content between Chinese (Simplified) and English.
3.  **Theme System**: Implement a Dark Mode that complements the "Zen Modern" aesthetic.

## Scope
-   **Navigation**:
    -   Update `useAppStore` or `App.tsx` to handle logic for finding the next/prev lesson ID across different modules.
    -   Wire up the buttons in `App.tsx`.
-   **i18n**:
    -   Create a translation dictionary (JSON/TS) for UI labels (Sidebar, Buttons, Headings).
    -   Update `lessons.ts` and `challenges.ts` to support localized content fields (e.g., `title_en`, `title_zh`).
    -   Add a language toggle in the UI.
-   **Dark Mode**:
    -   Extend `tailwind.config.js` to support `dark:` variants.
    -   Define a "Dark Ink" palette (inverted colors: dark grey bg, light text).
    -   Add a theme toggle in the UI.

## Risks
-   **Content Volume**: Duplicating all lesson text for translation is time-consuming. We will scaffold the structure and translate key UI elements + first few lessons as a proof of concept.
-   **State Complexity**: Managing Language + Theme + Lesson + View state might bloat `store.ts`.

## Alternatives
-   **Library for i18n**: `react-i18next` is standard but might be overkill for a simple learning app. A lightweight custom hook or Zustand slice is preferred for simplicity.
