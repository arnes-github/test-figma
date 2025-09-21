# Technical Context

This document outlines the specific technologies, development environment setup, technical constraints, dependencies, and tool usage patterns relevant to the project.

## Technologies Used
- [List all primary programming languages, frameworks, libraries, and databases.]
- Frontend : 
    - Frontend Framework
        - React (v18.2.0) - Main frontend framework
        - TypeScript - For type safety
    - UI Framework & Component Libraries
        - Material-UI (MUI) (v5.14.20) - Main UI component library
        - Emotion - CSS-in-JS styling (used by MUI)
    - State Management
        - Redux Toolkit (v2.2.5) - State management
        - React Redux (v9.1.2) - React bindings for Redux
        - Redux Persist (v6.0.0) - State persistence


## Tool Usage Patterns
- Maven for backend build, webpack for frontend bundling.
- Junit Jupiter for unit testing
- Figma MCP. The Figma mockup to reproduce is located here:https://www.figma.com/design/EUUv5YogaRiqfKKtqYAbYo/-Archives--Le-Bailleur-Digital?node-id=5-46163&t=bYh99pBtjN6juZKk-4

## Code Standards and Best Practices
- Adherence to SOLID principles
- In the project, a "UI Kit" must be created to centralized the UI components derived from the Figma mockup. So that if the Figma is updated, only this part will be impacted.
