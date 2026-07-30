import { useEffect, useState } from 'react'
import './App.css'

interface RepoSummary {
  name: string
  description: string | null
  url: string
  homepage: string | null
  language: string | null
  stars: number
  updatedAt: string
  tagline: string
}

const API_BASE = import.meta.env.VITE_API_BASE as string | undefined
const GITHUB_USERNAME = 'eddie7ch'

// Backend proxy (adds AI taglines) when configured, otherwise call the public GitHub API directly from the browser.
async function fetchRepos(): Promise<RepoSummary[]> {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/api/repos`)
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return res.json() as Promise<RepoSummary[]>
  }

  const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`)
  if (!res.ok) throw new Error(`GitHub API request failed: ${res.status}`)
  type GitHubRepo = {
    name: string
    description: string | null
    html_url: string
    homepage: string | null
    language: string | null
    stargazers_count: number
    updated_at: string
    fork: boolean
    archived: boolean
  }
  const repos = (await res.json()) as GitHubRepo[]
  return repos
    .filter((r) => !r.fork && !r.archived)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      updatedAt: r.updated_at,
      tagline: r.description ?? `A ${r.language ?? 'software'} project.`,
    }))
}

function App() {
  const [repos, setRepos] = useState<RepoSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRepos()
      .then(setRepos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="portfolio">
      <header className="portfolio-header">
        <h1>Eddie Chongtham — Project Portfolio</h1>
        <p>Live feed of public GitHub repositories, pulled via the GitHub API.</p>
      </header>

      {loading && <p className="status">Loading repos…</p>}
      {error && <p className="status error">Couldn't load repos: {error}</p>}

      <div className="repo-grid">
        {repos.map((repo) => (
          <a key={repo.name} className="repo-card" href={repo.homepage || repo.url} target="_blank" rel="noreferrer">
            <h2>{repo.name}</h2>
            <p className="tagline">{repo.tagline}</p>
            <div className="meta">
              {repo.language && <span className="language">{repo.language}</span>}
              <span className="stars">★ {repo.stars}</span>
            </div>
          </a>
        ))}
      </div>
    </main>
  )
}

export default App
