# Spec: Navigation Fix

## MODIFIED Requirements

### Requirement: Linear Navigation
The user MUST be able to navigate sequentially through the curriculum.

#### Scenario: Clicking Next Lesson
- **Given** the user is on "Struct Concept" (Lesson 1)
- **When** they click "Next Lesson"
- **Then** they should be taken to "Declaration & Definition" (Lesson 2).

#### Scenario: Crossing Module Boundaries
- **Given** the user is on the LAST lesson of Module 1
- **When** they click "Next Lesson"
- **Then** they should be taken to the FIRST lesson of Module 2.

#### Scenario: Button State
- **Given** the user is on the very first lesson
- **Then** the "Previous Lesson" button should be disabled or hidden.
