# Implementation Plan: Khelsea Personal Website

## Overview

Implementation language: TypeScript (Astro, Tailwind CSS, Vanilla JS, Vitest, fast-check). Work is done one stage (top-level task) at a time. Each stage ends with a checkpoint task that updates `docs/PROGRESS.md` (status, short note, files created, decision changes, next stage) and then stops to ask the Owner for review before the next stage starts. A new chat can start a stage by reading `docs/PROGRESS.md`, `.kiro/steering/project-context.md`, and this spec.

## Project Context

- Owner: Khelsea Mourinho Sihotang, Informatics student, semester 4. Domain: `khelsea.my.id`.
- Goal: a light, fast, single-page personal website for the general public (mostly on phones, from the Instagram bio link) and for HR/recruiters.
- Principles: KISS, static output, no backend or database at runtime, no admin dashboard, no contact form, no heavy animation.
- Stack: Astro, Tailwind CSS, Vanilla JS, TypeScript. Hosting on Cloudflare Pages. Media in Cloudflare R2 (`cdn.khelsea.my.id`). Optional Cloudflare Worker for the GitHub contribution graph. Base URLs come from `.env`.
- Content: JSON Data Files in Git. Every image is already WebP. No conversion scripts.
- Language: Indonesian is the default, English is the second language. UI Terms are always English. Descriptive Text follows the chosen language and falls back to the other language when empty.
- Look: dark minimalist by default, with a light theme toggle. Sticky navbar: Home, About, Skills, Portfolio, Contact.
- Working rules: one stage at a time, then stop and ask the Owner. Update `docs/PROGRESS.md` at each checkpoint. Do not start a stage until the Owner asks for it.

## Questions to Ask the Owner

Ask the Owner for these items when the matching stage needs them. Do not invent real personal data. Use clearly marked placeholders until the Owner answers.

| Stage | Ask for |
|-------|---------|
| 4 (Home) | Photo (transparent WebP), role line text, short bio (Indonesian first, English later) |
| 5 (About) | Experience, organization, and education entries: title, place, period, short description |
| 6 (CV page) | CV PDF and one WebP image per CV page |
| 7 (Skills) | Skill list and SVG logo for each skill |
| 8 (Portfolio) | Project, certificate, and award images with a short description each, and whether a smaller `thumb` file exists |
| 9 (Contact) | Gmail address, Instagram, LinkedIn, and GitHub URLs |
| 11 (Deployment) | Cloudflare account steps the Owner must do, R2 bucket name, final domain status |
| 12 (Optional) | GitHub username and whether to enable the contribution graph |

## Tasks

- [x] 1. Stage 1: Project scaffold and project memory
  - [x] 1.1 Create the Astro + Tailwind CSS + TypeScript project in the workspace root
    - Static output, scripts `dev`, `build`, `preview`
    - No UI framework and no charting library
    - _Requirements: 14.1, 14.2, 14.3, 14.4_
  - [x] 1.2 Add environment configuration
    - Create `.env.example` with `PUBLIC_CDN_BASE_URL` and `PUBLIC_API_BASE_URL`
    - Add `.env` to `.gitignore` and initialize Git
    - Add a build-time check that fails with a clear message when a required variable is missing
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.6_
  - [x] 1.3 Create the project memory files
    - `docs/PROGRESS.md` with the stage list, statuses, key decisions, and next stage
    - `.kiro/steering/project-context.md` with the "Project Context" and "Questions to Ask the Owner" sections copied from this file, and pointers to the spec and `docs/PROGRESS.md`
    - Include this rule: when the Owner says "lanjutkan" (continue), read `docs/PROGRESS.md`, find the first unfinished stage, do only that stage, then stop at its checkpoint
    - _Requirements: 18.5_
  - [x] 1.4 Set up Vitest and fast-check with one passing sample test
  - [x] 1.5 Checkpoint: finish Stage 1
    - Confirm build and tests run, update `docs/PROGRESS.md`, stop and ask the Owner for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [x] 2. Stage 2: Data models and core helpers
  - [x] 2.1 Define data types and create the Data Files
    - Types for `Localized`, `Profile`, `CvData`, `TimelineEntry`, `Skill`, `GalleryItem`
    - Create `profile`, `cv`, `experience`, `organization`, `education`, `skills`, `projects`, `certificates`, `awards` JSON files (empty arrays, placeholder profile)
    - _Requirements: 9.8, 12.1, 12.2, 12.4, 12.5, 7.3_
  - [x] 2.2 Implement `pickText`, `parseLang`, and `parseTheme`
    - Defaults: language `id`, theme `dark`
    - _Requirements: 9.1, 9.5, 9.6, 10.1, 10.3_
  - [x] 2.3 Implement `mediaUrl` and the base URL readers
    - Read the CDN Base URL and API Base URL from the Environment Configuration only
    - _Requirements: 8.5, 13.1, 13.5_
  - [x] 2.4 Implement `splitGallery` with a default limit of 5
    - _Requirements: 7.4, 7.5, 7.6, 7.8_
  - [x] 2.5 Implement `computeVisibility`
    - Groups, sections, and navbar links; Home always rendered
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [ ]* 2.6 Write property test for localized text fallback
    - **Property 3: Localized text fallback**
    - **Validates: Requirements 9.5**
  - [ ]* 2.7 Write property test for stored preference parsing
    - **Property 4: Stored preference parsing**
    - **Validates: Requirements 9.6, 10.3**
  - [ ]* 2.8 Write property test for media URL joining
    - **Property 5: Media URL joining**
    - **Validates: Requirements 8.5**
  - [ ]* 2.9 Write property test for gallery split
    - **Property 2: Gallery split preserves items and limits the first view**
    - **Validates: Requirements 7.4, 7.5, 7.6, 7.8**
  - [ ]* 2.10 Write property test for visibility
    - **Property 1: Visibility follows content**
    - **Validates: Requirements 2.1, 2.2, 2.3, 2.4**
  - [x] 2.11 Checkpoint: finish Stage 2
    - Run all tests, update `docs/PROGRESS.md`, stop and ask the Owner for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [x] 3. Stage 3: Base layout, navbar, toggles, and footer
  - [x] 3.1 Create `BaseLayout`
    - Page title and description in `<head>`, no link preview image
    - Inline script that applies the stored language and theme before first paint
    - Dark minimalist theme tokens and a light theme
    - _Requirements: 9.7, 10.1, 10.4, 16.2, 16.3_
  - [x] 3.2 Create the `LocalText` component
    - Render both language spans with fallback applied, and the CSS that shows only the active language
    - Keep UI Terms in English in both languages
    - _Requirements: 9.3, 9.4, 9.5_
  - [x] 3.3 Create the sticky `Navbar`
    - Links from `computeVisibility`, scroll offset so titles are not covered, compact single row on mobile
    - _Requirements: 1.2, 1.3, 1.4, 1.5, 1.6, 2.3, 15.2_
  - [x] 3.4 Create the Language Toggle and Theme Toggle
    - "ID | EN" text at the top right, no flags
    - Save choices, no smooth scrolling when reduced motion is requested, no heavy animation
    - _Requirements: 9.2, 9.3, 9.6, 10.2, 10.3, 10.5, 10.6_
  - [x] 3.5 Create the `Footer` with one line of copyright and the Owner's name
    - _Requirements: 16.1_
  - [x] 3.6 Checkpoint: finish Stage 3
    - Check the page at small phone, large phone, tablet, and desktop widths in both themes
    - Update `docs/PROGRESS.md`, stop and ask the Owner for review
    - _Requirements: 15.1, 15.6, 18.1, 18.2, 18.3, 18.4_

- [x] 4. Stage 4: Home section
  - [x] 4.1 Create the `Home` section
    - Greeting, role line, bio as Descriptive Text, in that order
    - Transparent WebP photo from the repository, loaded immediately; photo left on desktop, above and centered on mobile
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_
  - [x] 4.2 Add the CV Button
    - Label "Preview/Download CV", opens `/cv` in a new tab
    - _Requirements: 4.1, 4.2_
  - [x] 4.3 Checkpoint: finish Stage 4
    - Review with the Owner's real photo and text if available, update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [x] 5. Stage 5: About section
  - [x] 5.1 Create the `TimelineGroup` component for Experience, Organization, and Education entries
    - _Requirements: 5.1, 5.4, 5.5_
  - [x] 5.2 Create the `About` section layout
    - Desktop: Experience on top left, Organization below it, Education on the right
    - Mobile: Experience, Organization, Education stacked
    - Hide groups and the section when the Data Files are empty
    - _Requirements: 2.1, 2.2, 5.2, 5.3_
  - [x] 5.3 Checkpoint: finish Stage 5
    - Review with sample or real data, update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 6. Stage 6: CV preview page
  - [~] 6.1 Create `pages/cv.astro`
    - Same theme as the site, Download and Back buttons at the top, all CV page images in order
    - First image loaded immediately, remaining images lazy, one CV for both languages
    - _Requirements: 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9_
  - [~] 6.2 Checkpoint: finish Stage 6
    - Note in `docs/PROGRESS.md` that the PDF must be uploaded to R2 with `Content-Disposition: attachment`
    - Update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 7. Stage 7: Skills section
  - [~] 7.1 Create the `Skills` section
    - Logo from `public/skills/` followed by the name, no levels, no third-party assets
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [~] 7.2 Checkpoint: finish Stage 7
    - Review with sample logos, update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 8. Stage 8: Portfolio galleries
  - [~] 8.1 Create the `Gallery` component
    - Image and description per item, reserved width and height, lazy thumbnails, alternative text
    - Use `thumb` when present and the full image otherwise
    - First 5 items visible, the rest carry the `hidden` attribute
    - _Requirements: 7.2, 7.3, 7.9, 7.10, 8.1, 8.2, 8.3, 8.4, 8.5, 8.7_
  - [~] 8.2 Add the "Show more" script
    - Button appears only when there are more than 5 items, reveals all remaining items, then removes itself
    - _Requirements: 7.4, 7.5, 7.6, 7.7, 7.8_
  - [~] 8.3 Add the full-size image dialog
    - Native `<dialog>`, full-size image source set only on open
    - _Requirements: 8.3_
  - [~] 8.4 Create the `Portfolio` section with Projects, Certificates, and Awards in that order
    - Hide empty categories and the section when all are empty
    - _Requirements: 2.1, 2.4, 7.1_
  - [~] 8.5 Checkpoint: finish Stage 8
    - Test with sample data of 3, 5, 6, and 30 items, update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 9. Stage 9: Contact section
  - [~] 9.1 Create the `Contact` section
    - "Copy Email" button and links to Instagram, LinkedIn, and GitHub; no form
    - _Requirements: 11.1, 11.5, 11.6, 11.7_
  - [~] 9.2 Add the copy-email script
    - Copy the Gmail address, show a brief confirmation, show selectable text if copying fails
    - _Requirements: 11.2, 11.3, 11.4_
  - [ ]* 9.3 Write an edge-case test for a rejected clipboard call
    - _Requirements: 11.4_
  - [~] 9.4 Checkpoint: finish Stage 9
    - Update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 10. Stage 10: Quality checks
  - [~] 10.1 Write data validation tests
    - Data Files parse, Descriptive Text has `id` and `en` keys, gallery items have width and height, `cv.pages` is valid
    - _Requirements: 8.2, 9.8, 12.1, 12.2_
  - [~] 10.2 Write the build check script over `dist/`
    - Static output, no hardcoded CDN or API URL, no third-party hosts, alt text on every image, lazy and eager attributes, title and description, no preview image, no form, no back-to-top, no admin files, `.env` ignored
    - _Requirements: 1.6, 6.4, 8.1, 8.6, 8.7, 11.6, 12.4, 12.5, 13.2, 13.4, 14.1, 16.2, 16.3_
  - [~] 10.3 Run responsive and accessibility checks
    - Screenshots at small phone, large phone, tablet, and desktop in both themes
    - Check horizontal scroll, touch targets, contrast, keyboard focus
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 15.6_
  - [~] 10.4 Checkpoint: finish Stage 10
    - Update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ] 11. Stage 11: Deployment
  - [~] 11.1 Write `docs/DEPLOY.md`
    - Cloudflare Pages settings (build command, output folder, environment variables), R2 bucket and `cdn.khelsea.my.id`, PDF upload with `Content-Disposition: attachment`, custom domain steps
    - _Requirements: 13.5, 14.5, 14.6_
  - [~] 11.2 Walk through deployment with the Owner and verify
    - Build with different base URLs and confirm all media URLs change
    - _Requirements: 13.5, 14.5, 14.6_
  - [~] 11.3 Checkpoint: finish Stage 11
    - Update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

- [ ]* 12. Stage 12 (optional): GitHub contribution graph
  - [ ]* 12.1 Create the Contribution Worker
    - Fetch GitHub data with a Worker secret, cache for 6–24 hours, return compact JSON
    - _Requirements: 17.3, 17.4, 13.6_
  - [ ]* 12.2 Create the `ContributionGraph` frontend
    - Load after page load, plain SVG/HTML, hide on failure
    - _Requirements: 17.1, 17.2, 17.5_
  - [ ]* 12.3 Verify the Worker and the graph
    - Cache hit on the second request, token absent from responses and bundle, failed request hides the graph
    - _Requirements: 17.3, 17.4, 17.5_
  - [ ]* 12.4 Checkpoint: finish Stage 12
    - Update `docs/PROGRESS.md`, stop and ask for review
    - _Requirements: 18.1, 18.2, 18.3, 18.4_

## Notes

- Tasks marked with `*` are optional. Stage 12 is optional as a whole.
- Property tests use fast-check with Vitest and run at least 100 iterations each.
- Each stage ends with a checkpoint. Do not start the next stage before the Owner approves.
- To continue in a new chat, read `docs/PROGRESS.md` first, then the task list for the next stage.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4"] },
    { "id": 2, "tasks": ["1.5"] },
    { "id": 3, "tasks": ["2.1", "2.2", "2.3", "2.4"] },
    { "id": 4, "tasks": ["2.5", "2.6", "2.7", "2.8", "2.9"] },
    { "id": 5, "tasks": ["2.10"] },
    { "id": 6, "tasks": ["2.11"] },
    { "id": 7, "tasks": ["3.1", "3.2"] },
    { "id": 8, "tasks": ["3.3", "3.4", "3.5"] },
    { "id": 9, "tasks": ["3.6"] },
    { "id": 10, "tasks": ["4.1"] },
    { "id": 11, "tasks": ["4.2"] },
    { "id": 12, "tasks": ["4.3"] },
    { "id": 13, "tasks": ["5.1"] },
    { "id": 14, "tasks": ["5.2"] },
    { "id": 15, "tasks": ["5.3"] },
    { "id": 16, "tasks": ["6.1"] },
    { "id": 17, "tasks": ["6.2"] },
    { "id": 18, "tasks": ["7.1"] },
    { "id": 19, "tasks": ["7.2"] },
    { "id": 20, "tasks": ["8.1"] },
    { "id": 21, "tasks": ["8.2", "8.3"] },
    { "id": 22, "tasks": ["8.4"] },
    { "id": 23, "tasks": ["8.5"] },
    { "id": 24, "tasks": ["9.1"] },
    { "id": 25, "tasks": ["9.2"] },
    { "id": 26, "tasks": ["9.3"] },
    { "id": 27, "tasks": ["9.4"] },
    { "id": 28, "tasks": ["10.1", "10.2"] },
    { "id": 29, "tasks": ["10.3"] },
    { "id": 30, "tasks": ["10.4"] },
    { "id": 31, "tasks": ["11.1"] },
    { "id": 32, "tasks": ["11.2"] },
    { "id": 33, "tasks": ["11.3"] },
    { "id": 34, "tasks": ["12.1"] },
    { "id": 35, "tasks": ["12.2"] },
    { "id": 36, "tasks": ["12.3"] },
    { "id": 37, "tasks": ["12.4"] }
  ]
}
```
