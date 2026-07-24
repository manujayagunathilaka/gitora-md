# Gitora.md Product Specification

## 1. Overview

Gitora.md is an open-source GitHub Profile README generator.

It guides users through entering profile information, choosing a design template, previewing generated Markdown, and copying or downloading a ready-to-use `README.md`.

## 2. Problem

Many developers, especially beginners, want an attractive GitHub profile but struggle with:

- Markdown syntax
- Section organization
- Skill badges
- GitHub stats cards
- Consistent spacing
- Choosing what information to include
- Avoiding broken links
- Making the profile look professional

## 3. Product Goal

Allow a user to create a polished GitHub Profile README without manually writing Markdown.

## 4. Success Criteria

A first-time user should be able to:

- Understand the product immediately
- Complete the builder without documentation
- Generate valid Markdown
- Copy or download the output
- Use the result in a GitHub profile repository

## 5. Personas

### Student Developer

Needs guidance, examples, and a beginner-friendly flow.

### Working Developer

Wants a fast, professional README with minimal effort.

### Open-Source Contributor

Wants clear architecture and an easy way to add templates or translations.

## 6. MVP Features

### Landing Page

- Product explanation
- Primary call to action
- Template preview section
- Open-source repository link
- Privacy-focused messaging

### Profile Builder

Sections:

- Basic information
- About
- Current work and learning
- Skills and technologies
- Featured projects
- GitHub username
- Social and contact links
- GitHub stats options
- Template selection

### Preview

- Rendered Markdown preview
- Raw Markdown source
- Template switching without data loss
- Desktop and mobile-friendly layout

### Export

- Copy Markdown
- Download `README.md`

### Persistence

- Save the draft in localStorage
- Restore the draft on reload
- Allow the user to reset all data

## 7. Functional Requirements

- Required fields must be validated.
- Optional empty fields must not generate output.
- Unsafe URLs must be rejected.
- Switching templates must preserve profile data.
- Preview, copied content, and downloaded content must match.
- User data must remain in the browser during the MVP.
- The app must function without signing in.

## 8. Non-Functional Requirements

- Responsive
- Keyboard accessible
- Fast initial load
- Type-safe
- Testable
- Open-source friendly
- No personal tracking required
- No paid service dependency

## 9. Non-Goals

- AI writing assistant
- Automatic GitHub publishing
- User accounts
- Cloud syncing
- Payments
- Team collaboration
- Full portfolio website generation

## 10. Future Possibilities

- Sinhala and additional languages
- Shareable configuration links
- Import from GitHub
- Direct GitHub publishing
- Community template marketplace
- Project README generator
- Portfolio bio generator
- Optional cloud profiles
