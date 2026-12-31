// Runs before every build. Fetches PUBLIC repo data from the GitHub REST API
// and saves it as static JSON, so no token ever reaches the browser.
// If the request fails, the previous file is kept (or an empty one is written)
// and the GitHub section simply hides itself.
import { existsSync, writeFileSync } from 'node:fs'

const USER = 'PranjalPatil0202'
// Repo names to leave out of the portfolio, e.g. assessment or practice repos
const EXCLUDE = []
const OUT = new URL('../src/data/github.json', import.meta.url)

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' }
// Optional, server-side only (set in Vercel → Environment Variables). Raises rate limits.
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

try {
  const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed&type=owner`, {
    headers,
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`)
  const data = await res.json()
  const repos = data
    .filter((r) => !r.fork && !r.private && !EXCLUDE.includes(r.name))
    .map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      url: r.html_url,
      homepage: r.homepage || null,
      pushedAt: r.pushed_at,
    }))
  writeFileSync(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n')
  console.log(`[github] saved ${repos.length} public repos`)
} catch (err) {
  console.warn(`[github] fetch skipped: ${err.message}`)
  if (!existsSync(OUT)) {
    writeFileSync(OUT, JSON.stringify({ fetchedAt: null, repos: [] }, null, 2) + '\n')
    console.warn('[github] wrote empty data — the section will be hidden')
  }
}
