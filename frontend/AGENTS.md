## UI/UX Design Guidelines

### Existing Design System

The Welcome Page already establishes the project's
global design system.

IMPORTANT:

- Preserve the existing design system.
- Do not introduce a completely different color palette.
- Reuse the existing CSS variables and Tailwind theme tokens.
- Do not modify the Welcome Page styling unnecessarily.

### Theme Colors

Use the existing CSS variables:

Light mode:

- page: #ffffff
- ink: #12394f
- tint: #eaf4fa
- line: #cfe3ee
- mute: #5b7c8f

Dark mode:

- page: #0c2433
- ink: #eaf4fa
- tint: #14354a
- line: #24516b
- mute: #9fc3d8

Brand:

- SPEC blue: #2b84b3
- SPEC dark blue: #1f6a93
- Navy: #0c2433
- Card: #14354a

### Tailwind Theme Tokens

Use existing utilities where appropriate:

- bg-page
- text-ink
- bg-tint
- border-line
- text-mute
- bg-spec
- bg-spec-dark
- bg-navy
- bg-card

Do not redefine existing theme tokens unnecessarily.

### Dark Mode

- Follow the existing `.dark` class strategy.
- Preserve compatibility with the current ThemeProvider.
- Do not implement a second independent theme system.
- Ensure newly created pages support both light and dark modes.

### Navigation

Use a collapsible sidebar inspired by YouTube:

- Expanded mode: icons and labels.
- Collapsed mode: compact icon navigation.
- Main content adjusts to sidebar width.
- Mobile navigation uses a responsive drawer.

### Top Navigation

Include:

- Sidebar toggle
- SPEC logo
- Notifications icon
- Circular profile avatar with dropdown.

Do not include a search bar in the current version.

### Design Consistency

- Reuse existing animations where appropriate.
- Maintain consistent spacing, typography, borders, and cards.
- Prefer subtle transitions.
- Respect prefers-reduced-motion.
- Ensure responsive layouts and accessibility.
