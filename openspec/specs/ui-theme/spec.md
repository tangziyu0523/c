# ui-theme Specification

## Purpose
TBD - created by archiving change scaffold-ink-wash-site. Update Purpose after archive.
## Requirements
### Requirement: Visual Aesthetic
The application MUST adhere to a strict "Ink and Wash" visual theme to differentiate it from standard coding platforms.

#### Scenario: Global Visual Style
- **Given** the user opens the website
- **Then** the background should have a "Rice Paper" texture (color `#F5F1E8`).
- **And** the headings should use a handwriting/calligraphy font (e.g., "Ma Shan Zheng").
- **And** the primary interactive color should be "Cinnabar Red" (`#C23B22`).

### Requirement: Layout Structure
The layout MUST be responsive and follow the "Ink Mountain" thematic arrangement.

#### Scenario: Dashboard Layout
- **Given** the user is on the learning dashboard
- **Then** a Sidebar should be visible on the left containing the "Ink Mountain" logo and navigation modules.
- **And** the Main Content area should display the current lesson details.
- **And** the edges of containers (`InkCard`) should appear slightly irregular or hand-drawn, not perfectly sharp.

### Requirement: Mascot Interaction
The mascot "Moke Xiaobai" MUST provide feedback based on user actions.

#### Scenario: Mascot Feedback
- **Given** the user is reading a concept
- **Then** the "Moke Xiaobai" (Little White Fox) mascot should appear in the corner.
- **When** the user completes a task successfully
- **Then** the mascot should change to a "Happy/Celebrating" state.
- **When** the user makes a mistake
- **Then** the mascot should change to a "Thinking/Encouraging" state.

