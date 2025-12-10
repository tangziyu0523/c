# Layout Optimization Spec

## Problem
The current layout needs improvements in visual hierarchy, responsiveness, and content prioritization. The coding area is too small, and the header contains unnecessary elements (avatar/title) that clutter the view.

## Requirements
1.  **Header Cleanup**:
    - Remove the `Mascot` (avatar) element from the `App.tsx` header.
    - Remove associated title text if it refers to the Mascot's message.
    - Re-layout the remaining header elements (Lesson Title, Breadcrumbs) to fill the space effectively.

2.  **Main Layout Redesign**:
    - Change the main grid/flex layout to prioritize the Code Editor.
    - **Expand Editor**: Increase the width of the Code Practice area by at least 30%.
    - **Responsive**: Ensure the layout stacks correctly on smaller screens (mobile/tablet).
    - **Spacing**: Adjust margins and padding to create better visual separation between "Concept" (Left) and "Practice" (Right).

3.  **Code Editor Improvements**:
    - **Font Size**: Increase editor font size (e.g., from 14px to 15px or 16px).
    - **Line Spacing**: Optimize line height for better readability.
    - Ensure syntax highlighting and autocomplete features remain functional.

## Technical Implementation
1.  **Modify `src/App.tsx`**:
    - Remove `<Mascot ... />` usage in the header.
    - Change the main content container from `grid-cols-1 xl:grid-cols-3` to a Flexbox layout or a weighted Grid (e.g., `grid-cols-12` with `col-span-4` vs `col-span-8` or `col-span-3` vs `col-span-9`).
    - Recommendation: Use `flex lg:flex-row flex-col`. Set Left Column to `w-full lg:w-[400px] xl:w-[450px]` (fixed width) and Right Column to `flex-1`. This guarantees the editor takes all remaining space, significantly increasing its size on large screens.

2.  **Modify `src/components/learning/CodeEditor.tsx`**:
    - Update `options` prop in `Editor` component:
        - `fontSize`: 15 or 16.
        - `lineHeight`: ~24px (or relative 1.5).

## Verification
- **Visual Check**: Editor should look significantly wider on Desktop.
- **Responsiveness**: On mobile, columns should stack vertically.
- **Header**: No mascot, title aligns correctly.
- **Editor**: Text is larger and more readable.
