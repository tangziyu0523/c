# Design: Global Systems Update

## Navigation Logic
We need a helper function `getNextLesson(currentLessonId)` that:
1.  Finds the current module and lesson index.
2.  If there is a next lesson in the current module, return it.
3.  If not, find the next module and return its first lesson.
4.  Return `null` if at the end.
(Same logic in reverse for `getPrevLesson`).

## Internationalization (i18n)
### Data Structure
```typescript
type Language = 'en' | 'zh';

// UI Strings
const translations = {
  en: {
    'nav.curriculum': 'Curriculum',
    'nav.dojo': 'Dojo',
    // ...
  },
  zh: {
    'nav.curriculum': '课程',
    'nav.dojo': '道场',
    // ...
  }
}

// Content Content
interface LocalizedContent {
  en: string;
  zh: string;
}
// Update Lesson interface to use LocalizedContent or separate fields
```

## Theme System (Dark Mode)
-   **Light**: `bg-ink-bg` (#faf9f6), `text-ink-black` (#1a1a1a)
-   **Dark**: `dark:bg-[#1a1a1a]`, `dark:text-[#faf9f6]`
-   **Components**:
    -   `InkCard`: `bg-white` -> `dark:bg-[#2a2a2a]`
    -   `Sidebar`: `bg-white` -> `dark:bg-[#2a2a2a]`
    -   Borders: `border-ink-gray` -> `dark:border-white/10`

### Toggle UI
A fixed or header-located switch group:
`[ 🌞/🌙 ] [ 🇨🇳/🇬🇧 ]`
