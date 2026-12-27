# Asset Storage Architecture

Two places hold assets. The split follows `design.md` (Key decisions).

## 1. In the repository (`public/`): small, few files

Served from the site's own domain (`khelsea.my.id`). Astro copies `public/` to the output unchanged, so WebP and SVG files keep their format and transparency.

```
public/
  photo/
    home.webp        # Home photo, transparent WebP (upload here)
  skills/
    <skill>.svg      # one SVG logo per skill, e.g. html.svg, python.svg
```

- Home photo path in the site: `/photo/home.webp`
- Skill logo path in the site: `/skills/<skill>.svg`
- Skill file names: lowercase, no spaces, use `-` (e.g. `node-js.svg`). `skills.json` refers to the file name.

## 2. Cloudflare R2 (`cdn.khelsea.my.id`): many or large files

Not stored in Git. Upload manually to the R2 bucket. JSON Data Files store the path only; the full URL is built from `PUBLIC_CDN_BASE_URL`.

```
<bucket root>
  cv/
    cv.pdf           # upload with Content-Disposition: attachment
    page-1.webp      # one WebP per CV page, in order
    page-2.webp
  projects/
    <slug>.webp      # full-size image
    <slug>-thumb.webp  # optional, same aspect ratio as the full image
  certificates/
    <slug>.webp
    <slug>-thumb.webp
  awards/
    <slug>.webp
    <slug>-thumb.webp
```

- JSON examples: `"image": "projects/my-app.webp"`, `"thumb": "projects/my-app-thumb.webp"`, `"pdf": "cv/cv.pdf"`.
- `<slug>`: lowercase, no spaces, use `-`, unique within its folder.
- Every image is already WebP. Record `width` and `height` of the full-size image in the JSON.

## Rules

- Do not put portfolio images, CV pages, or the PDF in `public/`.
- Do not put the Home photo or skill logos in R2.
- No third-party hosted assets.
