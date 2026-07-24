# Gitora.md UI Specification

## 1. Main Navigation

Recommended items:

- Home
- Builder
- Templates
- GitHub repository
- Theme toggle

## 2. Landing Page

Sections:

1. Hero
2. How it works
3. Template previews
4. Privacy and open-source message
5. Final call to action

Primary call to action:

`Build your README`

## 3. Builder Layout

### Desktop

- Left panel: form and settings
- Right panel: preview and source
- Sticky preview when practical

### Mobile

- Form and preview stack vertically
- Use tabs or a segmented control to switch between editor, preview, and source
- Primary actions remain reachable

## 4. Form Sections

- Basic details
- About you
- Current work and learning
- Skills
- Tools
- Projects
- GitHub stats
- Social links
- Template

Each section should clearly show whether it is optional.

## 5. Preview Controls

- Rendered preview
- Markdown source
- Copy button
- Download button
- Reset button
- Template selector

## 6. Empty States

### Empty Preview

Explain that the preview updates as the user enters profile details.

### No Skills

Offer a searchable technology selector.

### No Projects

Explain that featured projects are optional.

## 7. Validation

- Show field-level messages.
- Keep messages actionable.
- Do not use generic “Invalid input” when a specific message is possible.
- Focus the first invalid field on submit.

## 8. Accessibility

- All interactive controls keyboard accessible
- Visible focus
- Proper labels
- Accessible dialogs
- Live feedback for copy/download
- Sufficient contrast
- Reduced motion support

## 9. Visual Style

- Modern developer-tool aesthetic
- Spacious layout
- Subtle borders
- Limited decorative effects
- Clear hierarchy
- Avoid excessive gradients and animation
