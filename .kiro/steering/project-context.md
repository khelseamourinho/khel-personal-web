# Project Context: Khelsea Personal Website

## Where to look

- Spec: `.kiro/specs/khelsea-personal-website/` (requirements.md, design.md, tasks.md)
- Progress: `docs/PROGRESS.md`

## Continue rule

When the Owner says "lanjutkan" (continue), read `docs/PROGRESS.md`, find the first unfinished stage, do only that stage, then stop at its checkpoint and ask the Owner for review.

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
