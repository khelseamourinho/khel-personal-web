# Progress: Khelsea Personal Website

Spec: `.kiro/specs/khelsea-personal-website/` (requirements.md, design.md, tasks.md)
Project context: `.kiro/steering/project-context.md`

## Stages

| Stage | Name | Status | Notes |
|-------|------|--------|-------|
| 1 | Project scaffold and project memory | Done | Astro + Tailwind + TS scaffold, env check, project memory, Vitest + fast-check. `npm run build` and `npm test` pass. |
| 2 | Data models and core helpers | Done | Types, i18n, media URL, gallery, visibility, prefs helpers, and placeholder JSON data. `npm test` (16 tests), `npm run build`, and `npx astro check` (0 errors) pass. |
| 3 | Base layout, navbar, toggles, and footer | Done | BaseLayout, Navbar, Toggles, Footer wired into `index.astro` with a placeholder `#home` section. Checked at 360/430/768/1280px in dark and light: no horizontal scroll, navbar one row (57px), language and theme persist after reload. `npm test` (16), `npm run build`, `npx astro check` (0 errors) pass. |
| 4 | Home section | Done | `Home.astro` wired into `index.astro` (photo with edge glow, role line, short bio, CV button). Checked at 360px and 1280px in dark and light: no horizontal scroll (scrollWidth equals clientWidth). `npm test` (16), `npm run build`, `npx astro check` (0 errors) pass. Open issues below. |
| 5 | About section | Done | `About.astro` and `TimelineGroup.astro` wired into `index.astro`. Two columns on md and up: Experience (left, includes Organization entries) and Education (right); stacked on mobile. Checked at 1280 (dark) and 360 (light): no horizontal scroll. `npm test` (16), build, `astro check` (0 errors) pass. Data is the Owner's temporary content. |
| 6 | CV preview modal | Done | The `/cv` page was replaced by a centered pop-up card on Home (not full screen) with a blurred backdrop and a short fade/scale animation (off with reduced motion). Closes only with X. Real CV files from the CDN. Checked at 360 and 1280px in dark and light: no horizontal scroll. `npm test` (16), build, `astro check` (0 errors) pass. |
| 7 | Skills section | Not started | |
| 8 | Portfolio galleries | Not started | |
| 9 | Contact section | Not started | |
| 10 | Quality checks | Not started | |
| 11 | Deployment | Not started | |
| 12 | GitHub contribution graph (optional) | Not started | |

## Key decisions

- Static Astro site, Tailwind CSS, Vanilla JS, TypeScript. No UI framework, no charting library, no backend, no form, no admin dashboard.
- Hosting on Cloudflare Pages. Media on Cloudflare R2 (`cdn.khelsea.my.id`). Base URLs come from `.env` (`PUBLIC_CDN_BASE_URL`, `PUBLIC_API_BASE_URL`).
- Content lives in JSON Data Files in Git. All images are already WebP.
- Indonesian is the default language, English is second. UI Terms stay English. Descriptive Text falls back to the other language when empty.
- Dark theme by default with a light toggle. Sticky navbar: Home, About, Skills, Portfolio, Contact.
- Tests: Vitest and fast-check.

## Stage 1 files created

`package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.env.example`, `.gitignore`, `scripts/check-env.mjs`, `src/pages/index.astro`, `src/styles/global.css`, `tests/sample.test.ts`, `docs/PROGRESS.md`, `.kiro/steering/project-context.md`.

## Decision changes in Stage 1

- Versions: Astro 7, Tailwind CSS 4 (via `@tailwindcss/vite`), Vitest 5, fast-check 5, TypeScript 6.
- `scripts/check-env.mjs` requires both `PUBLIC_CDN_BASE_URL` and `PUBLIC_API_BASE_URL`, even though the Worker is optional. Set both (placeholder values are fine) before `npm run build`.
- fast-check is imported as `import * as fc from 'fast-check'`.

## Stage 2 files created

- Helpers: `src/lib/types.ts`, `src/lib/env.ts`, `src/lib/i18n.ts`, `src/lib/media.ts`, `src/lib/gallery.ts`, `src/lib/visibility.ts`, `src/lib/prefs.ts`.
- Data (placeholders): `src/data/profile.json`, `experience.json`, `organization.json`, `education.json`, `cv.json`, `skills.json`, `projects.json`, `certificates.json`, `awards.json`.
- Tests: `src/lib/i18n.test.ts`, `src/lib/media.test.ts`, `src/lib/visibility.test.ts`, `tests/gallery.test.ts`.

## Decisions in Stage 2

- `computeVisibility`: Contact section visibility is based on `profile.email` and `profile.socials`.
- Optional property tests 2.6-2.10 were skipped and are not done. fast-check is available if they are added later.

## OPEN ISSUES (Owner action needed)

- **Home photo is now transparent but low resolution.** `public/photo/home.webp` is 320x320 with alpha (all four corners alpha 0, center 255). At hero size (about 600 to 840 px wide) it is upscaled 2 to 2.6x and looks soft. A 960x960 transparent export would fix it; then update `width`/`height` in `Home.astro`. There is also a tiny stray semi-transparent speck in the empty area upper-left of the figure (visible as a dot next to the greeting); erase it when re-exporting.
- **CV files are now real (resolved).** `cv.json` uses `cv/cv2026.pdf` and `cv/cv-page-1.webp` (906x1280) from the CDN; `public/cv-placeholder/` was removed. Old note: CV files were placeholders. `src/data/cv.json` points to `public/cv-placeholder/` (a 2-page PLACEHOLDER WebP set and a one-page placeholder PDF). Owner must supply the real PDF and one WebP per page, upload them to R2, update `cv.json` (paths without a leading `/`, e.g. `cv/cv.pdf`, `cv/page-1.webp`, with real `width`/`height`), and delete `public/cv-placeholder/`.

## Stage 4 files created

`src/components/Home.astro`, `public/photo/home.webp`, and an edit to `src/pages/index.astro`.

## Decision changes in Stage 4

- Home content comes from `src/data/profile.json`. Role line and bio are still placeholders until the Owner supplies final text.
- New Home layout: on md and up, three columns (`1fr auto 1fr`) with the photo in the center (w-60 at md, w-[30rem] capped at 34rem tall at lg). Left column: greeting, name, role (right-aligned). Right column: bio and CV button. DOM order is greeting, role, bio, CV, then photo; grid placement and `order-first` put the photo first on mobile (centered, stacked). Glow (drop-shadow rim light and blurred blob) is kept. Checked at 360, 768, and 1280 in dark and light: no horizontal scroll. `npm test`, build, and `astro check` pass.
- A `:focus-visible` rule for the CV button was added in `Home.astro`; checks were re-run after it.
- Hero rework (Owner feedback: bigger photo, bigger text, text next to photo, dark main theme): section is `min-h-[calc(100svh-var(--navbar-height))]`. Photo width: `min(88vw, 60svh)` on mobile, `min(62svh, 38vw)` at md, `min(78svh, 48vw)` at lg (about 614 px at 1280x800, 842 px at 1920x1080). Name is `text-5xl` up to `lg:text-7xl`, role `text-xl` to `lg:text-3xl`, bio `text-lg` to `lg:text-xl`. Text columns overlap the photo box by 40 to 64 px (the photo has transparent margins). `main` in `index.astro` widened from `max-w-5xl` to `max-w-[90rem]` so the large name fits at 1920; the navbar stays at `max-w-5xl`. Dark is confirmed as default (no stored value gives `data-theme=dark`). Checked at 360, 768, 1280, 1920 in dark and light: no horizontal scroll. Tests (16), build, and `astro check` pass.

## Stage 5 files created

`src/components/About.astro`, `src/components/TimelineGroup.astro`, edits to `src/pages/index.astro`, `src/lib/types.ts`, `src/data/experience.json`, `src/data/education.json`.

## Decision changes in Stage 5

- Owner change: Organization is merged into Experience. The About section has two columns: Experience (left) and Education (right). `organization.json` still exists and is optional; its entries are appended to the Experience column.
- `TimelineEntry` now has separate fields per line: `title` (top, bold), `heading` (Localized, large bold), `place`, `tag` (Localized badge), `period` (Localized, badge at the right of the top line), `text` (Localized, last line). All except `title` are optional and hidden when empty.
- Education data: Universitas Sultan Ageng Tirtayasa (GPA is part of the heading) and SMA Negeri 7 Medan. Logos before the title are planned later as an optional `logo` field once the Owner supplies files.
- Design follows the Owner's reference (numbered dots on a vertical line, period badge, tag badge) in the site theme. No hover or active-item highlighting.
- Requirements 5.x and design.md still mention a separate Organization group; update them if the Owner wants the spec to match.

## Stage 6 files created

`src/components/CvModal.astro`, edits to `src/components/Home.astro`, `src/pages/index.astro`, and `src/data/cv.json`. `src/pages/cv.astro` was removed.

## Decision changes in Stage 6

- Owner change: the `/cv` page is gone. The Home CV button is a `<button data-cv-open>` that opens a centered pop-up `<dialog>` card (width min(92vw, 48rem), max height 88svh, backdrop blur 8px, 200 ms fade+scale; reduced motion: no animation). Checked at 360, 768, 1280 in dark and light, with and without reduced motion: no horizontal scroll, card keeps a gap from the edges, repeated open/close is safe. It (`CvModal.astro`, Vanilla JS, no library) with a header (title, Download, X) and a scrollable image area.
- The modal closes with the X button or a click on the backdrop (see Revision below). Esc is blocked (`cancel` and `keydown` are prevented) and Back is not handled.
- CV page images get their `src` only when the modal first opens. Focus moves to the modal body on open and returns to the Preview button on close. Page scroll is locked while open. Buttons are at least 44px.
- The modal shows "CV is not available yet." when `pages` is empty and hides Download when `pdf` is empty.
- Path rule: a path with a leading `/` is a local file in `public/`; otherwise it is joined to the CDN Base URL with `mediaUrl`.
- The real PDF must be served with `Content-Disposition: attachment`, because the `download` attribute is ignored for a different origin. Without that header the PDF opens in the tab.
- Checked with Playwright at 360 and 1280 in dark and light: no horizontal scroll, images load on open, Download href points to the CDN PDF, Esc does not close, X closes, focus returns, scroll lock is released. `npm test` (16), build (only `/index.html`), and `astro check` (0 errors) pass.

- Revision 6.1 (Owner feedback), all in `src/components/CvModal.astro`, Vanilla JS:
  - Clicking the blurred backdrop now closes the modal with the same closing animation as X. This replaces the earlier "X only" decision. Both pointerdown and click must hit the backdrop, so clicks inside the card and drags that end outside do not close it. Esc is still blocked.
  - X button turns accent-colored on hover. Download label is now "Download CV (PDF)"; the "CV" title is hidden under 30rem so the header stays on one row at 360px.
  - Card is `min(100vw - 24px, 38rem)` (about 608px on desktop, 12px side margin on phones), max height 85svh.
  - Outline is thin and soft again: 1px border (accent 20% mixed into `--color-border`) and a light shadow (`0 8px 28px` at 22% black). Visible in dark and light without being harsh. At 100% zoom the CV page fills the card width (562px image), so one page is nearly whole on 1280x800 with a little scroll.
  - Visible scrollbar: 12px with a surface track and accent thumb (`::-webkit-scrollbar`; `scrollbar-color` only as a Firefox fallback, because it would disable the webkit styling in Chromium). A bottom fade with "Scroll to see more" hides at the bottom of the scroll area.
  - Zoom: Zoom out / percent (click resets to 100%) / Zoom in buttons, 44px targets, 100% to 300% in 25% steps. Pages widen and the body scrolls on both axes; the view center is kept. Ctrl/Cmd + wheel (and trackpad pinch) zooms with preventDefault; plain wheel still scrolls. Zoom resets on open and close. Minus is disabled at 100%, plus at 300%.
  - Checked with Playwright at 360, 768, 1280 in dark and light: header on one row, X hover color, backdrop close, card click and drag-out do not close, button and Ctrl+wheel zoom, reset on reopen, 12px scrollbar, no page horizontal scroll, focus returns to Preview. `npm test` (16), build, and `astro check` pass.
## Next stage

Stage 7: Skills section. Do not start until the Owner asks ("lanjutkan"). Needs from the Owner: skill list and an SVG logo for each skill.

## Working rule

One stage at a time. At each checkpoint, update this file and stop to ask the Owner for review. Do not start the next stage until the Owner asks.
