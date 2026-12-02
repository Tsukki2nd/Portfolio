# My Portfolio

Next.js site (no extra libraries) ready to deploy on Vercel.

## What to edit

| What                                   | Where                                   |
| -------------------------------------- | --------------------------------------- |
| All text: name, bio, projects, jobs    | `content/site.ts`                       |
| Pictures                               | `public/images/` (see README.txt there) |
| Resume PDF                             | `public/resume.pdf`                     |
| Accent color, light/dark colors, fonts | top of `app/globals.css`                |

Notepad++ is fine for all of these. You never need to touch the other files
unless you want to change the layout.

## See it on your computer (optional)

1. Install Node.js (LTS version) from https://nodejs.org
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 — the page refreshes as you save files.

You can skip this step and edit straight on GitHub instead (see below);
Vercel will build the site for you.

## Put it online with Vercel

1. Create a free account at https://github.com and create a new empty repository.
2. Upload this folder's contents to it. Easiest options:
   - **GitHub Desktop** (no commands): File > Add local repository, then Publish.
   - or on the repo page: **Add file > Upload files**, drag everything in
     (do not upload `node_modules` or `.next`).
3. Go to https://vercel.com, sign in with GitHub, click **Add New > Project**,
   pick your repository and click **Deploy**. Leave all settings as they are.
4. Done: you get a `something.vercel.app` address.

## Updating later

Edit `content/site.ts` (or add images), then commit and push (GitHub Desktop:
Commit, then Push). Vercel rebuilds and updates the site in about a minute.
You can also click the pencil icon on a file on github.com, edit it there and commit.

## Custom domain

Vercel project > Settings > Domains > add your domain and follow the DNS steps.

## Notes

- Images must be files inside `public/images/`. To use images from other websites
  you would first need to allow that domain in `next.config.mjs`.
- Project cards link out only if you fill in `href` for that project.

## Update: green network hero
- Hero background: `components/NetworkBackground.tsx` (follows `--accent-ink` in `app/globals.css`).
- ID badge: `components/Badge.tsx` (uses `about.photo` from `content/site.ts`).
- All text and images are still edited in `content/site.ts`.

## Update: redesign
- Progress line at the top: `components/ScrollFX.tsx` (also handles scroll-reveal and parallax).
- Moving background across the whole site: `components/PageBackground.tsx` + `NetworkBackground.tsx`.
- Glass cards and the crystal badge: the "REDESIGN LAYER" section at the end of `app/globals.css`.
- Numbers under the hero: `stats` in `content/site.ts`.
- To animate any element on scroll, add `data-reveal` to it. Add `style={{"--d": 1}}` to delay it.
