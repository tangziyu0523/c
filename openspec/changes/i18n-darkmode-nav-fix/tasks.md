# Tasks: Fix Nav, Add i18n & Dark Mode

1.  **Navigation Fix**
    - [x] Implement `findNextLesson` and `findPrevLesson` utilities in `src/utils/navigation.ts`.
    - [x] Update `App.tsx` to use these utilities for the "Next/Prev" buttons.
    - [x] Disable buttons if no next/prev lesson exists.

3.  **Theme System (Dark Mode)**
    - [x] Update `tailwind.config.js` to enable `darkMode: 'class'`.
    - [x] Update `store.ts` to manage `theme` state ('light' | 'dark').
    - [x] Add `dark:` classes to `AppShell`, `Sidebar`, `InkCard`, `CodeEditor`, etc.
    - [x] Create `ThemeToggle` component.

4.  **Internationalization (i18n)**
    - [x] Update `store.ts` to manage `language` state ('en' | 'zh').
    - [x] Create `src/i18n/translations.ts` for UI strings.
    - [x] Create `LanguageToggle` component.
    - [x] Refactor `lessons.ts` to include Chinese content (or at least structure for it).
    - [x] Update UI components to use translated strings.
