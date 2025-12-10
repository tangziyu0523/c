# Spec: Theme System

## ADDED Requirements

### Requirement: Dark Mode
The application MUST support a Dark Mode for low-light environments.

#### Scenario: Toggling Dark Mode
- **Given** the user is in Light Mode
- **When** they click the "Moon" icon
- **Then** the background should change to dark charcoal (`#1a1a1a`).
- **And** the text should change to off-white (`#faf9f6`).
- **And** the `InkCard` backgrounds should darken.

### Requirement: Theme Persistence
The user's theme preference MUST be persisted (in memory for now, localStorage later).

#### Scenario: Default Theme
- **Given** the user opens the app for the first time
- **Then** it should default to Light Mode (matches the Ink Wash aesthetic).
