# MarineCare Website - Master Architecture & Coding Instructions

## 1. File Size Ceiling
- **Maximum 100 Lines per File**: No file (component, style, utility, or config) may exceed 100 lines after Prettier formatting.
- Decompose larger components into focused subcomponents, custom hooks, or helper modules whenever approaching this limit.

## 2. Modular Component Architecture
- Every component must reside in its own dedicated, self-contained module directory:
  ```
  Component/
  ├── Component.tsx          # Presentation & rendering (<= 100 lines)
  ├── Component.styles.ts    # Style definitions & token mappings
  ├── Component.utils.ts     # Component-specific logic & helpers
  ├── Component.types.ts     # TypeScript interfaces & prop types
  ├── Component.constants.ts # Component strings & data constants
  └── index.ts               # Public barrel export
  ```

## 3. Style & Utility Separation
- **Strict Separation**: Styles and utility functions must reside in separate files with appropriate extensions (`.styles.ts`, `.utils.ts`, `.constants.ts`).
- Never mix raw utility algorithms or heavy styling blocks inside the presentation component.

## 4. Zero Hardcoded Strings & Magic Numbers
- **No Hardcoded Strings**: All user-facing text, labels, aria labels, and messages must be placed in constants/utility catalogs and imported.
- **No Hardcoded Numbers**: Never use hardcoded values for sizing, widths, paddings, margins, breakpoints, or card styles.
- Always consume standardized design tokens from the theme system.

## 5. Fully Customizable Centralized Theme System
- Maintain a single source of truth for all design tokens under `src/theme/`:
  - **Colors**: Marine brand palette, surfaces, accents, text hierarchy.
  - **Spacing & Sizing**: Standard layout grid, padding, margin, and gap scales.
  - **Typography**: Font families, scale, line heights, and weights.
  - **Breakpoints**: Responsive screen dimensions (`sm`, `md`, `lg`, `xl`, `2xl`).
  - **Card & Surface Styles**: Border radii, shadows, borders, and backdrop filters.
- Import tokens where needed to guarantee global customization and theme switching.

## 6. Reusability & DRY Codebase
- Build modular, highly reusable UI primitives (`Button`, `Card`, `Container`, `Badge`, `Heading`).
- Minimize code duplication across views by sharing foundational components and master utilities.

## 7. Content hierarchy
- Do not use eyebrow labels above headings. Lead sections with clear headings and supporting copy.
- Keep the project knowledge base and architecture documentation current when changes affect them.

