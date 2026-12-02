# Clean URLs: developer guide

The site now uses clean, nested URLs with no `.html` at the end. All the code-side work is
done. This guide covers what changed and the four things the hosting setup needs.

## What changed

| Before | Now |
| --- | --- |
| `/about.html` | `/about/` |
| `/programs/ap-biology.html` | `/programs/ap-biology/` |
| `/programs/ap-biology-1-on-1.html` | `/programs/ap-biology/1-on-1/` |
| `/programs/ap-biology-cohort.html` | `/programs/ap-biology/cohort/` |
| `/programs/ap-biology-practice-course.html` | `/programs/ap-biology/on-demand-course/` |
| `/programs/ap-biology-summer-head-start.html` | `/programs/ap-biology/cohort/summer-head-start/` |
| `/programs/sat-1-on-1.html` | `/programs/sat-prep/1-on-1/` |
| `/programs/practice-courses.html` | `/programs/on-demand-courses/` |
| `/guides/sat-prep-guides.html` | `/guides/sat-prep-guides/` |

The same rules apply to every page. The full old-to-new list for all 245 pages is in
[`docs/url-map.json`](url-map.json), and the build regenerates it.

- **Format pages sit under their subject:** `1-on-1/`, `cohort/` and `on-demand-course/`. They don't repeat the subject name.
- **Each page is a folder with an `index.html`:** for example, `about/index.html` and `programs/ap-biology/on-demand-course/index.html`.
- **Links are relative** (`../../about/`), so the site also works from a preview subfolder.
- **Already updated:** every canonical tag, `sitemap.xml`, the breadcrumb structured data (JSON-LD) and the social share URLs.

## How it works in the code

- `clean_urls.mjs` holds the URL rules: `publicPath`, `outputFile` and `toPublicUrl`, plus the link rewriter.
- The page generators still name pages by their **old file path**, such as `"programs/ap-biology.html"`. The last build step writes each page to its folder and rewrites every link, so keep using old-style paths in generator code. The build converts them.
- `index.html` (the hand-written homepage) is rewritten in place on each build, so its links are now folder style (`programs/ap-biology/`). Either style works when you edit it.
- `404.html` stays a file at the root, with root-absolute links (`/about/`), because the server shows it at whatever URL was requested.
- The `Webinar sales pages/` folder keeps its own URLs.

Build and test the same way as before:

```bash
node build_sitemap_pages.mjs
node --test tests/*.test.mjs
```

`tests/clean-urls.test.mjs` fails if any link, image or script on any page points to a missing
file, if an old `.html` page is left behind, or if a canonical tag or sitemap entry isn't clean.

## What the hosting needs

### 1. Serve `folder/index.html` for `/folder/`

Most static hosts already do this: Netlify, Vercel, Cloudflare Pages, GitHub Pages, Firebase and
Apache. On nginx:

```nginx
index index.html;
location / { try_files $uri $uri/ =404; }
```

On S3 + CloudFront, use the S3 **website endpoint**, or add a CloudFront function that appends
`index.html` to URLs ending in `/`.

### 2. One trailing-slash style: always end with `/`

Every internal link, canonical tag and sitemap entry ends with `/`. Make `/about` redirect
permanently (301) to `/about/` so Google only ever sees one version.

- **Netlify:** default behavior.
- **Vercel:** add `"trailingSlash": true` in `vercel.json`.
- **Cloudflare Pages:** default behavior.
- **Apache:** automatic for folders.
- **nginx:** the `try_files` rule above redirects folders to the slash version.

### 3. `404.html` at the site root

Set it as the custom error page. Its links are root-absolute, so it looks right at any depth.
This assumes production serves the site from the domain root (`https://masteryourcourses.com/`),
not a subfolder.

### 4. Redirects from the old `.html` URLs

**The site isn't live yet, so no redirects are required.** Add them if any old link was shared
before launch: ads, emails, the webinar pages, social posts or bookmarks. Each entry in
`docs/url-map.json` becomes one permanent (301) redirect, for example:

```
# Netlify _redirects
/about.html                                 /about/                                 301
/programs/ap-biology-practice-course.html   /programs/ap-biology/on-demand-course/  301
```

```nginx
# nginx: one line per entry in docs/url-map.json
location = /about.html { return 301 /about/; }
```

## After launch

- In Google Search Console, submit `https://masteryourcourses.com/sitemap.xml`. `robots.txt` already points to it.
- Use the URL Inspection tool on a few pages to confirm the canonical tag Google picked matches the clean URL.

## Backend notes

- Any Stripe success, cancel or return URLs, and any email links, should use the new URLs. Example: `https://masteryourcourses.com/programs/ap-biology/on-demand-course/`.
- `Webinar sales pages/AfterTheWebinarSalesPage.html` sends people to `/BootcampConfirmation.html` after payment. That page isn't in this repo, and it wasn't before this change either. Make sure it exists wherever that funnel is hosted.

## Local preview

Folder links like `about/` don't work when you open files directly from disk, so run a small
local server from the project folder:

```bash
python3 -m http.server 8000     # then open http://localhost:8000/
# or: npx serve .
```
