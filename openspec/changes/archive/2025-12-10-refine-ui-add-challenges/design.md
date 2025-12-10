# Design: Modern Ink & Challenge System

## Visual Direction: "Zen Modern"
-   **Philosophy**: Less noise, more focus. Use white space effectively.
-   **Colors**:
    -   Primary: Deep Charcoal (`#1a1a1a`) instead of pitch black.
    -   Accent: Vibrant Vermilion (`#e63946`) for actions/highlights.
    -   Background: Very subtle off-white (`#faf9f6` - "Isabelline") instead of heavy paper texture.
-   **Typography**:
    -   Headings: Calligraphy font used sparingly (only H1/H2).
    -   Body: Clean Sans-Serif (Inter or system-ui) for better readability, replacing the heavy Serif usage.
-   **Components**:
    -   `InkCard`: Remove the heavy border. Use a soft shadow (`box-shadow: 0 4px 20px -2px rgba(0,0,0,0.1)`) and a subtle corner radius.
    -   `InkButton`: Flat design with a subtle brush-stroke hover animation (using SVG filters or CSS clip-path).

## Challenge Module Architecture

### Data Model
```typescript
interface Challenge {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  starterCode: string;
  testCases: { input: string; expectedOutput: string }[];
}
```

### UI Flow
1.  **Sidebar**: New "Challenge Dojo" section.
2.  **Challenge List**: A grid/list view showing all 30 challenges with difficulty badges and completion status (locked/unlocked logic could be added later).
3.  **Challenge Workspace**: Similar to the Lesson Practice panel but focused purely on solving the specific problem with test case validation.

## Bug Fix Strategy
-   Investigate `currentLessonId` state in `store.ts`.
-   Ensure `App.tsx` conditionally renders `LessonView` vs `ChallengeView` based on the selected route (might need to refactor `useAppStore` to handle "views" or add React Router).
