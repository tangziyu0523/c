# Project Context

## Purpose
To provide a comprehensive collection of resources, code examples, exercises, and mini-projects for self-studying the C programming language ("C Language Self-Study Family Bucket"). The goal is to facilitate learning from basic syntax to advanced system programming concepts through practical coding.

## Tech Stack
- **Language**: C (Targeting C11 or C17 standards)
- **Compilers**: GCC / Clang
- **Build System**: Makefile / CMake
- **Debugging**: GDB / LLDB
- **Tools**: Valgrind (for memory leak detection)

## Project Conventions

### Code Style
- **Naming**: `snake_case` for variables and functions; `PascalCase` for structs/typedefs; `SCREAMING_SNAKE_CASE` for macros and constants.
- **Indentation**: 4 spaces.
- **Braces**: K&R style (opening brace on the same line).
- **Comments**: Code should be heavily commented to explain the "why" and "how" for educational purposes.

### Architecture Patterns
- **Directory Structure**: Organized by topic difficulty or category (e.g., `01_basics`, `02_control_flow`, `03_pointers`, `04_data_structures`).
- **Modularity**: Separation of interface (`.h`) and implementation (`.c`) for reusable modules.

### Testing Strategy
- **Unit Testing**: Simple `assert()` based tests for algorithms or a lightweight framework like Unity or CMocka.
- **Verification**: Compilation without warnings (`-Wall -Wextra -Werror`).
- **Memory Safety**: Periodic checks with Valgrind to ensure no memory leaks.

### Git Workflow
- `main`: Stable, reviewed code.
- Feature branches for new chapters or topics.
- Commits should be descriptive, referencing the topic being covered.

## Domain Context
- **Memory Management**: heavy focus on manual memory management (malloc, free), pointers, and buffer safety.
- **System Programming**: Low-level operations, file I/O, and process management.
- **Algorithms & Data Structures**: Implementation of standard structures (Linked Lists, Trees, Hash Maps) in C.

## Important Constraints
- Code should be standard-compliant to ensure portability across Linux/macOS/Windows where possible.
- Avoid non-standard compiler extensions unless explicitly demonstrating them.

## External Dependencies
- Standard C Library (libc)
- Potential future dependencies: ncurses (for TUI), SQLite (for database examples), or SDL (for graphics examples).
