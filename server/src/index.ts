import express from 'express';
import cors from 'cors';
import { fetchPublicRepos } from './github.js';
import { generateTagline } from './tagline.js';
import type { RepoSummary } from './types.js';

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3001;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'eddie7ch';

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/repos', async (_req, res) => {
  try {
    const repos = await fetchPublicRepos(GITHUB_USERNAME);
    const summaries: RepoSummary[] = await Promise.all(
      repos.map(async (repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        stars: repo.stargazers_count,
        updatedAt: repo.updated_at,
        tagline: await generateTagline(repo),
      })),
    );
    res.json(summaries);
  } catch (err) {
    res.status(502).json({ error: (err as Error).message });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
