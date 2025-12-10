# ui-refinement Specification

## Purpose
TBD - created by archiving change refine-ui-add-challenges. Update Purpose after archive.
## Requirements
### Requirement: Modern Aesthetic
The visual style MUST be modernized to be "Clean and Minimalist" while retaining the Ink theme identity.

#### Scenario: Global Style Update
- **Given** the user views any page
- **Then** the background should be a subtle off-white (`#faf9f6`) without heavy noise textures.
- **And** the body text should be a clean Sans-Serif font for readability.
- **And** the "Ink Red" accent should be vibrant (`#e63946`).

#### Scenario: Card Component
- **Given** an `InkCard` is displayed
- **Then** it should have a subtle shadow and rounded corners.
- **And** it should NOT have a thick, irregular black border (removed to reduce visual noise).

### Requirement: Navigation Reliability
The navigation system MUST reliably switch between content.

#### Scenario: Opening a Lesson
- **Given** the user clicks a lesson in the Sidebar
- **Then** the main content area MUST update to show that lesson immediately.
- **And** the sidebar selection state must reflect the active lesson.

