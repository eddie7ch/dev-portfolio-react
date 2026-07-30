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

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3001'

function App() {
  const [repos, setRepos] = useState<RepoSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/repos`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json() as Promise<RepoSummary[]>
      })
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
