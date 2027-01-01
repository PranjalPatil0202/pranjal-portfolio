# Pranjal Patil — Portfolio

Personal portfolio of **Pranjal Nandu Patil**: Software Engineer | Full-Stack Developer | AI/ML Enthusiast.

A static single-page site built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion (Framer Motion), Lucide icons,
three.js via React Three Fiber (the 3D hero) and Lenis (smooth scrolling).

The 3D hero loads in its own chunk after the page text, pauses when it scrolls off screen, stays still for
visitors who prefer reduced motion, and falls back to a CSS shape if WebGL is unavailable.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
npm run lint
```

Node.js 20.19+ or 22.12+ is required (Vite 8).

## Where to edit content

All text lives in `src/data/`, separate from the components:

| File | What it holds |
| --- | --- |
| `personal.ts` | Name, email, photo, education, social links |
| `skills.ts` | Skill categories, plus `skillEvidence`: which projects use each skill |
| `experience.ts` | Internship timeline |
| `projects.ts` | The three project case studies, their links and showcase colours (`theme`) |
| `achievements.ts` | Achievements |
| `certifications.ts` | Certifications. Add `verifyUrl` to show a "Verify" link on a card |
| `github.json` | Generated at build time. Don't edit by hand |

Assets live in `public/`: `images/pranjal-*.webp`, `og-image.png` and `favicon.svg`.

The **View Resume** button opens the resume from Google Drive (`resumeUrl` in `personal.ts`).
To update the resume without changing the link, open the file in Drive and use ⋮ → File information → Manage versions.

## GitHub section

`scripts/fetch-github.mjs` runs before every `npm run build` (the `prebuild` script).

- It calls the public GitHub REST API and saves repo names, descriptions, languages and update dates to `src/data/github.json`. It saves no stars, commit counts or other statistics.
- No token is ever sent to the browser.
- If the request fails, the last saved file is kept. If no file exists, the section hides itself.
- To leave a repo out, add its name to `EXCLUDE` in the script.
- Optional: add a `GITHUB_TOKEN` environment variable in Vercel to raise the API rate limit. It's used only at build time.

## SEO

The title, description, Open Graph and Twitter tags are in `index.html`.
Open Graph image URLs have to be absolute. The build fills them in from:

1. `SITE_URL` (for example `https://pranjalpatil.dev`), if you set it, or
2. Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets automatically.

In a local build without either, those tags are left out.

## Deploy (GitHub + Vercel)

1. Create an empty GitHub repository, for example `portfolio`.
2. Push this folder to it:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/PranjalPatil0202/portfolio.git
   git push -u origin main
   ```
3. On vercel.com, choose **Add New → Project** and import the repo. Vercel detects Vite on its own:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Optional: under **Settings → Environment Variables**, set `SITE_URL` if you use a custom domain.
5. Deploy. Each push to `main` redeploys the site and refreshes the GitHub data.

### After deploying, check

- [ ] **View Resume** opens the resume in Google Drive
- [ ] The nav links scroll to each section, and the mobile menu opens and closes
- [ ] The LinkedIn link opens your profile (it couldn't be checked automatically)
- [ ] The "Recently on GitHub" section shows your repos
- [ ] Pasting the URL into LinkedIn or WhatsApp shows the preview image

## Structure

```
src/
  components/      Navbar, Hero, About, Skills, Experience,
                   Projects (pinned colour-wipe showcase), CaseStudyPanel (full details),
                   Achievements, Certifications, GitHubActivity, Finale, Contact, Footer
    fx/            WordReveal, ScrambleText, CountUp, Marquee, Magnetic, ScrollProgress
    three/         HeroScene (3D hero)
    ui/            Button, Reveal, SectionHeading, BrandIcons
    visuals/       Coded illustrations: dashboard, pipeline, resume, moderation
  data/            All content (typed)
  hooks/           useActiveSection, useScrolled
  styles/index.css Design tokens (@theme) and base styles
scripts/fetch-github.mjs
```

## Notes

- The project visuals are illustrations built in code with sample data, and each one is labelled that way. Real Call For Naukri admin screenshots aren't used because they show real customer names and internal data.
- The animations respect `prefers-reduced-motion`.
