# Sidebar Enhancement Spec

## Problem
The sidebar takes up valuable screen space and cannot be hidden. Users want to toggle its visibility and have their preference remembered.

## Requirements
1.  **Toggle Visibility**:
    - Add a button (e.g., hamburger menu or chevron) to show/hide the sidebar.
    - When hidden, the main content should expand to fill the screen.

2.  **Persistence**:
    - Remember the user's sidebar state (collapsed/expanded) across sessions (using `localStorage` or Store).

3.  **Animation**:
    - The sidebar should slide in/out smoothly.

## Technical Implementation
1.  **State Management**:
    - Add `isSidebarOpen` to `AppStore` (in `src/store.ts`) or manage locally in `AppShell` with `localStorage` sync.
    - Prefer `AppStore` for global access if needed, but `AppShell` local state is sufficient for UI layout. Given the requirement to "save user preference", `localStorage` is key.

2.  **Modify `src/components/layout/AppShell.tsx`**:
    - Wrap the `<aside>` in a container that handles width transitions.
    - Add a Toggle Button. Where?
        - Option A: Floating button on top-left of main content.
        - Option B: Button inside the Sidebar header to close, and a button in the main header to open.
        - Decision: A small floating toggle button near the top-left of the main content area (sticky or fixed) is common. Or integrated into the main layout header if one exists.
        - Since we are removing the "Avatar/Header" elements in `App.tsx`, we might have space there. But `AppShell` wraps everything.
        - Let's place a toggle button on the border between sidebar and main content, or a "Menu" icon in the top-left of the main content.

3.  **Modify `src/components/layout/Sidebar.tsx`**:
    - Ensure it handles being hidden (if using CSS display none) or zero width.
    - Use `framer-motion` for smooth width animation.

## Verification
- Click toggle -> Sidebar slides out/in.
- Refresh page -> Sidebar state remains as left.
- Mobile check -> Sidebar usually overlays on mobile, but this spec focuses on the desktop "div directory" behavior. We should ensure mobile menu still works (currently `Sidebar` is `hidden md:block`, implying no mobile menu exists yet? The current code shows `hidden md:block` for the aside. We might need to address mobile visibility too, but the user asked for "div directory" improvements, likely desktop focused).

