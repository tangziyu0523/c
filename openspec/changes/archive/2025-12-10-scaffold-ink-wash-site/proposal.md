# Proposal: Scaffold Ink-Wash Style C Learning Site

## Context
The project aims to provide a "C Language Self-Study Family Bucket". This proposal initiates the web platform component, specifically focusing on a unique "Ink and Wash" (Shui Mo) aesthetic to make learning C language data structures (Structs and Linked Lists) engaging and culturally resonant.

## Goal
Create a React-based web application with a distinctive hand-drawn/ink-wash visual style that teaches C language concepts through interactive modules, visualizations, and a code sandbox.

## Scope
- **Tech Stack**: React 18, TypeScript, Tailwind CSS, Monaco Editor, Framer Motion.
- **Visual Style**: "Ink and Wash" theme (Rice paper background, ink strokes, calligraphy fonts).
- **Content**: Two core modules: "Structs" (7 lessons) and "Linked Lists" (6 lessons).
- **Features**: 
    - Interactive Code Sandbox (Monaco).
    - Step-by-step Visualizations (Memory diagrams, Linked List animations).
    - 3-Layer Practice System (Fill-in-the-blank, Completion, Scratch).
    - "Moke Xiaobai" (Ink Guest Little White) mascot interactions.
    - Progress tracking and "Ink Seal" achievements.

## Risks
- **Visual Complexity**: Implementing organic ink effects in CSS/SVG might be time-consuming.
- **Mobile Responsiveness**: Complex layout with sidebars and code editors can be hard to adapt to mobile.
- **Browser Compatibility**: Advanced CSS filters or SVG effects for ink style might vary across browsers.

## Alternatives
- **Standard UI**: Using a standard library like MUI or AntD would be faster but lacks the "fun" and unique branding requested.
- **Static Content**: Using a static site generator (Hugo/Jekyll) would be easier for content but limits interactive features like the code sandbox and step-by-step visualizations.
