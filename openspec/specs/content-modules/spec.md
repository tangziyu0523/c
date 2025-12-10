# content-modules Specification

## Purpose
TBD - created by archiving change scaffold-ink-wash-site. Update Purpose after archive.
## Requirements
### Requirement: Struct Module
The curriculum MUST cover all essential aspects of C Structures.

#### Scenario: Struct Module Curriculum
- **Given** the user selects the "Struct" module
- **Then** they should see 7 sequential lessons:
    1. Concept (Analogy: File Folder)
    2. Declaration/Definition
    3. Member Access
    4. Structs & Functions
    5. Struct Pointers
    6. Arrays & Nesting
    7. Typedef usage

### Requirement: Linked List Module
The curriculum MUST cover the implementation and manipulation of Linked Lists.

#### Scenario: Linked List Module Curriculum
- **Given** the user selects the "Linked List" module
- **Then** they should see 6 sequential lessons:
    1. Basic Concept (vs Arrays)
    2. Create & Add Nodes
    3. Traversal & Search
    4. Deletion
    5. Advanced Types (Double/Circular)
    6. Practice (Josephus Problem)

### Requirement: Review Tools
Users MUST have tools to review concepts after completing lessons.

#### Scenario: Knowledge Cards
- **Given** the user finishes a lesson
- **Then** a "Knowledge Card" should be generated.
- **When** the user clicks the card
- **Then** it should flip to reveal the core concept or code snippet on the back.

