# Spec: Internationalization

## ADDED Requirements

### Requirement: Language Switching
The user MUST be able to switch the interface language between English and Chinese.

#### Scenario: Switching Language
- **Given** the interface is in English
- **When** the user toggles the language switch to "中文"
- **Then** all static UI text (Sidebar labels, Headers, Buttons) should update to Chinese.
- **And** the lesson content should display the Chinese version (if available).

### Requirement: Content Localization
The lesson content MUST support multiple languages.

#### Scenario: Localized Lesson
- **Given** a lesson data object
- **Then** it should contain `title_en`, `title_zh`, `content_en`, `content_zh`, etc.
