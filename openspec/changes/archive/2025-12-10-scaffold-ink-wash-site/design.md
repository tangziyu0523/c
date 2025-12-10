# Design: Ink-Wash C Learning Platform

## Architecture

### Frontend Stack
- **Framework**: React 18 + TypeScript (Vite bundler).
- **Styling**: Tailwind CSS for layout; Custom CSS/SVG for ink effects.
- **State Management**: Zustand (for lightweight global state like user progress, unlocked seals).
- **Routing**: React Router v6.
- **Editor**: `@monaco-editor/react`.
- **Animation**: `framer-motion` for transitions and step-by-step visualizations.

### Component Structure

#### Layout
- `AppShell`: Main container with background texture.
- `Sidebar`: Left navigation with "Ink Mountain" decorative elements.
    - `ModuleList`: Collapsible accordion for chapters.
    - `ProgressBar`: Ink stroke style progress indicator.
    - `SealCollection`: Grid of earned badges.
- `MainContent`: Central area with breadcrumbs and active lesson view.

#### Core Components
- `InkCard`: Container with irregular borders and brush-stroke shadows.
- `CalligraphyHeader`: Headings using web fonts (e.g., Ma Shan Zheng).
- `CodeSandbox`:
    - `EditorPane`: Monaco instance with custom theme (Rice paper bg).
    - `OutputPane`: Console output simulation.
    - `ControlPanel`: Run, Reset, Hint buttons with brush-stroke styling.
- `Visualizer`:
    - `MemoryGraph`: SVG representation of memory blocks.
    - `LinkedListAnim`: Interactive nodes connected by arrows.
- `Mascot`: "Moke Xiaobai" component that changes expressions based on state (idle, thinking, success, failure).

## Data Model

### Lesson Schema
```typescript
interface Lesson {
  id: string;
  title: string;
  module: 'struct' | 'linked-list';
  objectives: string[];
  content: MarkdownString; // Concept explanation
  visualization?: VisualizerConfig;
  practice: {
    type: 'fill-blank' | 'completion' | 'scratch';
    starterCode: string;
    solution: string;
    hints: string[];
    testCases: TestCase[];
  };
}
```

### User Progress
```typescript
interface UserState {
  completedLessons: string[]; // Lesson IDs
  earnedSeals: string[]; // Seal IDs
  currentLessonId: string;
}
```

## Visual System Details
- **Colors**:
    - Bg: `#F5F1E8` (Rice Paper)
    - Ink: `#2C2C2C` (Main Text/Borders)
    - Accent: `#C23B22` (Cinnabar Red - Highlights/Seals)
    - Secondary: `#3E5F8A` (Blue Ink - Info/Links)
- **Typography**:
    - Headers: "Ma Shan Zheng" or similar handwriting font.
    - Body: Serif font for readability (e.g., Noto Serif SC).
    - Code: Fira Code or JetBrains Mono.
- **Textures**:
    - Subtle paper grain overlay.
    - SVG filters for "turbulence" to create irregular ink edges.

## Visualizations
- **Linked List**: Nodes are drawn as ink rectangles. Pointers are curved brush strokes.
- **Animations**: Deletion of a node involves the node "fading" like drying ink, while pointers re-draw themselves.
