import type { GitHubRepo } from './types.js';

const GITHUB_API = 'https://api.github.com';

export async function fetchPublicRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(`${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'dev-portfolio-react' },
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos = (await res.json()) as GitHubRepo[];
  return repos.filter((r) => !r.fork && !r.archived);
}
