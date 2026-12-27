# Design Document

## Overview

The Website is a static, single-page personal site built with Astro, Tailwind CSS, and small Vanilla JavaScript scripts. All content lives in JSON Data Files in Git. Large media (portfolio images, certificates, CV page images, CV PDF) lives in Cloudflare R2 and is addressed through a configurable CDN Base URL. The Website is hosted on Cloudflare Pages. An optional Cloudflare Worker serves cached GitHub contribution data and is built last.

### Key decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Framework | Astro (static output), Tailwind CSS, Vanilla JS | Ships almost no JavaScript by default, which serves load speed and low device load. |
| UI framework (React) | Not used | No requirement needs it. Added only if a component truly requires it (Requirement 14.3). |
| Language | TypeScript for helper code and tests | Keeps the pure logic typed and testable. |
| Language switching | Render both languages in HTML, show one by an attribute on `<html>` | No extra requests, no flash, no client rendering. |
| Fallback of empty text | Resolved at build time by `pickText` | The empty value is never shown in either language. |
| Gallery "Show more" | All items are in the HTML; items after the first 5 carry the `hidden` attribute | Lazy images inside hidden elements are not fetched until shown. Simple and no extra requests. |
| Full-size image view | Native `<dialog>` element filled on click | No library, a few lines of JavaScript. |
| Skill logos and Home photo | In the repository (`public/`) | Small, few, and always served from the page's own domain (Requirements 3.6, 6.3). |
| Portfolio images, CV pages, CV PDF | Cloudflare R2 via CDN Base URL | Many or large files that should not live in Git. |
| Thumbnails | Optional `thumb` field per item | Matches the criteria that full-size images load on click without forcing the Owner to prepare a second file. |
| Progress tracking across chats | `docs/PROGRESS.md` plus a steering file | Gives a new chat the project context and the stage status (Requirement 18). |
| Testing | Vitest and fast-check for pure helpers; build checks and Playwright screenshots for the rest | Property tests fit only the few pure functions; the rest is UI and configuration. |

## Architecture

```mermaid
flowchart LR
  A[Owner edits JSON and code locally] --> B[Git / GitHub]
  B --> C[Cloudflare Pages: khelsea.my.id]
  D[Owner uploads WebP and PDF manually] --> E[Cloudflare R2: cdn.khelsea.my.id]
  C -->|images and CV files| E
  C -.->|optional, built last| F[Cloudflare Worker: cache]
  F --> G[GitHub API]
```

### Build and runtime flow

1. At build time, Astro reads the Data Files and the Environment Configuration, runs the pure helpers (`pickText`, `computeVisibility`, `splitGallery`, `mediaUrl`), and writes static HTML.
2. In the browser, a tiny inline script in `<head>` reads `localStorage`, sets `data-lang` and `data-theme` on `<html>`, and runs before first paint.
3. Small deferred scripts add toggles, "Show more", the full-size image dialog, and "Copy Email".
4. The optional Contribution Graph script runs after page load and calls the Worker through the API Base URL.

### Page structure

```mermaid
flowchart TB
  N[Navbar: sticky] --> H[Home: photo + greeting + role + bio + CV button]
  H --> AB[About: Experience / Organization left, Education right]
  AB --> S[Skills]
  S --> P[Portfolio: Projects, Certificates, Awards]
  P --> C[Contact: Copy Email + socials]
  C --> G[Contribution Graph, optional]
  G --> F[Footer]
```

Separate page: `/cv` (CV Page), opened in a new tab.

### Project layout

```
khel-web/
  .env.example
  .gitignore                 # includes .env
  astro.config.mjs
  package.json
  docs/PROGRESS.md           # stage status for new chats
  .kiro/steering/project-context.md
  public/
    photo/home.webp          # transparent WebP
    skills/*.svg
  src/
    data/                    # Data Files (JSON)
    lib/                     # pure helpers
    components/
    layouts/
    pages/index.astro
    pages/cv.astro
    scripts/                 # client Vanilla JS
    styles/
  tests/                     # Vitest + fast-check, data and build checks
  worker/                    # optional Contribution Worker (built last)
```

## Components and Interfaces

### Pure helpers (`src/lib`)

```ts
type Lang = 'id' | 'en';
type Theme = 'dark' | 'light';
interface Localized { id: string; en: string }

// i18n.ts
function pickText(text: Localized, lang: Lang): string;
// Returns text[lang] if it is non-empty after trimming, else the other language's value, else "".

// prefs.ts
function parseLang(stored: string | null): Lang;    // invalid or null -> 'id'
function parseTheme(stored: string | null): Theme;  // invalid or null -> 'dark'

// media.ts
function mediaUrl(base: string, path: string): string;
// Joins base and path with exactly one "/" between them.

// gallery.ts
interface GallerySplit<T> { visible: T[]; rest: T[]; showMore: boolean }
function splitGallery<T>(items: T[], limit?: number): GallerySplit<T>; // limit default 5

// visibility.ts
interface SiteData { /* the loaded Data Files */ }
interface Visibility {
  groups: Record<string, boolean>;   // each group rendered or not
  sections: Record<'home'|'about'|'skills'|'portfolio'|'contact', boolean>;
  navLinks: string[];                // links shown in the Navbar, in order
}
function computeVisibility(data: SiteData): Visibility;
```

### Astro components

| Component | Responsibility | Requirements |
|-----------|----------------|--------------|
| `BaseLayout` | `<head>` (title, description, no preview image), inline preference script, footer slot | 9.7, 10.4, 16 |
| `Navbar` | Sticky bar with section links, Theme Toggle, Language Toggle | 1, 2.3, 9.2, 10.2, 15.2 |
| `LocalText` | Renders both language spans from a `Localized` value, with fallback applied | 9.3–9.5 |
| `Home` | Photo, greeting, role, bio, CV Button | 3, 4.1–4.2 |
| `About` + `TimelineGroup` | Experience, Organization, Education groups and layout | 5 |
| `Skills` | Logo and name list | 6 |
| `Gallery` | Grid, "Show more", dialog trigger, used for Projects, Certificates, Awards | 7, 8 |
| `Contact` | Copy Email, social links | 11 |
| `ContributionGraph` | Optional graph, loads after page load | 17 |
| `Footer` | One-line copyright | 16.1 |
| `pages/cv.astro` | Top bar with Download and Back, then CV page images | 4 |

### Client scripts (`src/scripts`)

- `prefs-init` (inline in `<head>`): sets `data-lang`, `data-theme`, and `<html lang>` from `localStorage` before paint.
- `toggles`: switches theme and language and stores the choice.
- `show-more`: removes `hidden` from the remaining items of one Gallery, then removes the button.
- `lightbox`: opens a `<dialog>`, sets the full-size image source on open.
- `copy-email`: uses the Clipboard API, shows a short confirmation, falls back to selectable text on failure.
- `contribution-graph` (optional): fetches from the API Base URL after `load`, hides the section on failure.

### Contribution Worker interface (optional)

- `GET {API_BASE_URL}/contributions` returns compact JSON of daily counts.
- The Worker calls the GitHub API with a secret token, stores the result in the Cloudflare cache for 6–24 hours, and returns cached data on later requests.

## Data Models

All Descriptive Text uses `Localized`. Names, periods, and URLs are plain strings.

```ts
interface Profile {
  name: string;                 // "Khelsea Mourinho Sihotang"
  greeting: Localized;          // { id: "Halo, saya", en: "Hi, I'm" }
  role: Localized;              // { id: "Mahasiswa Informatika", en: "Informatics Student" }
  bio: Localized;
  email: string;                // Gmail address
  socials: { instagram: string; linkedin: string; github: string };
}

interface CvData {
  pdf: string;                  // path under CDN Base URL
  pages: { image: string; width: number; height: number }[];
}

interface TimelineEntry {       // experience, organization, education
  title: string;
  subtitle?: string;
  period?: string;
  text?: Localized;
}

interface Skill { name: string; icon: string }   // icon file in public/skills

interface GalleryItem {         // projects, certificates, awards
  image: string;                // path under CDN Base URL
  thumb?: string;               // optional smaller file with the same aspect ratio
  width: number;                // full-size image dimensions
  height: number;
  text: Localized;
}
```

- Files: `profile.json`, `cv.json`, `experience.json`, `organization.json`, `education.json`, `skills.json`, `projects.json`, `certificates.json`, `awards.json`.
- Array files are empty (`[]`) when the group has no content, so the group is hidden (Requirement 2).
- Data design assumption: timeline entries carry `title`, `subtitle`, `period`, and a localized description. The Owner can adjust fields when filling real data in the About stage.
- `width` and `height` describe the full-size image and are used to reserve space for the thumbnail, which must have the same aspect ratio.

### Environment Configuration

```
PUBLIC_CDN_BASE_URL=https://cdn.khelsea.my.id
PUBLIC_API_BASE_URL=https://<worker-name>.<account>.workers.dev
```

`.env.example` is committed. `.env` is ignored by Git. To move away from the custom domains, change both values and rebuild.

## Error Handling

| Situation | Handling |
|-----------|----------|
| Data File is empty | Group, section, and navbar link are not rendered (Requirement 2). |
| Localized value empty for chosen language | `pickText` returns the other language's value. If both are empty, nothing is rendered for that text. |
| Stored language or theme is missing or invalid | `parseLang` and `parseTheme` return the defaults (`id`, `dark`). |
| `localStorage` unavailable | Defaults are used and the choice lasts only for the current page view. |
| Clipboard API fails | The Gmail address is shown as selectable text (Requirement 11.4). |
| Contribution Worker fails or is slow | The Contribution Graph is hidden; other sections are unchanged (Requirement 17.5). |
| Image fails to load | The reserved box (fixed width and height) and the alternative text remain, so the layout does not shift. |
| CV PDF `download` across origins | The `download` attribute is ignored for a different origin (`cdn.khelsea.my.id`). The PDF object in R2 is uploaded with `Content-Disposition: attachment` so the browser downloads it. If that header is not set, the PDF opens in the tab and can be saved from the browser. |
| Missing environment variable at build | The build fails with a clear message instead of producing broken URLs. |

## Testing Strategy

Property-based testing fits only the pure helpers (`pickText`, `parseLang`/`parseTheme`, `mediaUrl`, `splitGallery`, `computeVisibility`). The rest of the Website is UI rendering, static configuration, or side effects, so those criteria use example, smoke, and integration checks.

### Property-based tests

- Library: **fast-check** with **Vitest**.
- Each property runs at least **100 iterations** (`numRuns: 100` or more).
- Each test carries the tag comment `Feature: khelsea-personal-website, Property N: <property text>`.
- One property test per Correctness Property below.

### Example and smoke tests

- Data validation (Vitest): every Data File parses, Descriptive Text fields have `id` and `en` keys, every gallery item has `width` and `height`, `cv.pages` is non-empty when present.
- Build checks (script over `dist/`): static output exists; no hardcoded CDN or API URL in source; no third-party hosts in output; every `<img>` has `alt`; thumbnails use `loading="lazy"` and the Home photo does not; `/cv` first image eager and the rest lazy; title and description present; no link preview image tag; CV Button opens a new tab; no contact form, back-to-top button, or admin files.
- Repository checks: `.env.example` exists, `.env` is in `.gitignore`, no UI framework or chart library in `package.json` unless a component needs it.

### Visual and behavior checks

- During each stage, run the dev server and take Playwright screenshots at small phone, large phone, tablet, and desktop widths, in both themes (Requirements 15.1, 15.2, 15.6).
- Manually check in the browser: sticky navbar and scroll offset, Language Toggle and Theme Toggle persistence without flash, "Show more", dialog, Copy Email confirmation and failure fallback, CV Page buttons, keyboard focus, touch target size, and contrast.

### Integration checks

- Build twice with different base URLs and confirm that all media and API URLs change (Requirement 13.5).
- Worker (optional stage): cache hit on the second request, token not present in responses or frontend bundle, failure hides the graph.

### Coverage map

| Requirement | Verification |
|-------------|--------------|
| 1 | Example and screenshots |
| 2 | Property 1 |
| 3 | Example and screenshots |
| 4 | Example, build checks, manual download check |
| 5 | Screenshots |
| 6 | Example, build checks |
| 7.1–7.3, 7.7, 7.9–7.10 | Example |
| 7.4–7.6, 7.8 | Property 2 |
| 8.1, 8.2, 8.3, 8.4, 8.6, 8.7 | Build checks, data validation, manual check |
| 8.5 | Property 5 |
| 9.1–9.4, 9.7, 9.8 | Example and data validation |
| 9.5 | Property 3 |
| 9.6, 10.3 | Property 4 |
| 10.1, 10.2, 10.4–10.6 | Example and manual check |
| 11 | Example and edge-case test (rejected clipboard) |
| 12, 13, 14 | Smoke and repository checks, integration for 13.5 |
| 15 | Screenshots and manual checks |
| 16 | Example and build checks |
| 17 | Example, integration, edge-case test (failed request) |
| 18 | Repository check that `docs/PROGRESS.md` exists; the rest is process |

## Correctness Properties

*A property is a statement that should hold for all valid inputs. Each property below is verified by one property-based test.*

### Property 1: Visibility follows content

*For any* set of Data Files, a group is rendered if and only if its Data File has at least one item, a section is rendered if and only if at least one of its groups is rendered (the Home Section is always rendered), and the Navbar links are exactly the links of the rendered sections, in the fixed order.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

### Property 2: Gallery split preserves items and limits the first view

*For any* list of items, `splitGallery` returns a `visible` list with `min(n, 5)` items that are the first items in their original order, a `rest` list that contains the remaining items in their original order, `visible` followed by `rest` equals the original list, and `showMore` is true if and only if `n > 5`.

**Validates: Requirements 7.4, 7.5, 7.6, 7.8**

### Property 3: Localized text fallback

*For any* `Localized` value and chosen language, `pickText` returns the chosen language's value when it is non-empty, otherwise the other language's value, and returns an empty string only when both values are empty.

**Validates: Requirements 9.5**

### Property 4: Stored preference parsing

*For any* string or null read from storage, `parseLang` returns the string when it is `id` or `en` and `id` otherwise, and `parseTheme` returns the string when it is `dark` or `light` and `dark` otherwise. Saving a valid value and parsing it back returns the same value.

**Validates: Requirements 9.6, 10.3**

### Property 5: Media URL joining

*For any* base URL (with or without trailing slashes) and relative path (with or without leading slashes), `mediaUrl` returns the base and the path separated by exactly one `/`, and the same result when the inputs are normalized in advance.

**Validates: Requirements 8.5**
