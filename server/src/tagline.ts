import type { GitHubRepo } from './types.js';

// Uses Anthropic Claude when ANTHROPIC_API_KEY is set; otherwise falls back to the repo's own description.
export async function generateTagline(repo: GitHubRepo): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const fallback = repo.description ?? `A ${repo.language ?? 'software'} project.`;

  if (!apiKey) return fallback;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-3-5-haiku-latest',
        max_tokens: 40,
        messages: [
          {
            role: 'user',
            content: `Write a punchy, one-sentence portfolio tagline (max 15 words, no quotes) for a GitHub repo named "${repo.name}" described as: "${repo.description ?? 'no description'}". Primary language: ${repo.language ?? 'unknown'}.`,
          },
        ],
      }),
    });

    if (!res.ok) return fallback;

    const data = (await res.json()) as { content?: { text?: string }[] };
    const text = data.content?.[0]?.text?.trim();
    return text || fallback;
  } catch {
    return fallback;
  }
}
