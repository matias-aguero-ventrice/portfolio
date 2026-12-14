import { NextResponse } from "next/server";

/* Datos publicos de GitHub para la seccion de estadisticas.
   Se piden desde el servidor y se guardan 1 hora: el navegador ya no llama a api.github.com
   (limite de 60 consultas/hora por IP) y la pagina no muestra errores 403 en la consola. */
export const revalidate = 3600;

const GITHUB_USER = "matias-aguero-ventrice";

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
};

function ghFetch(url: string, extra: Record<string, string> = {}) {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-github-stats", ...extra };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(url, { headers, next: { revalidate: 3600 } });
}

export async function GET() {
  try {
    const [userRes, reposRes, commitsRes] = await Promise.all([
      ghFetch(`https://api.github.com/users/${GITHUB_USER}`),
      ghFetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`),
      ghFetch(`https://api.github.com/search/commits?q=author:${GITHUB_USER}`).catch(() => null),
    ]);
    if (!userRes.ok || !reposRes.ok) throw new Error(`GitHub ${userRes.status}/${reposRes.status}`);

    const user = (await userRes.json()) as { public_repos: number; followers: number };
    const allRepos = (await reposRes.json()) as Repo[];

    const languages: Record<string, number> = {};
    for (const repo of allRepos) {
      if (repo.language) languages[repo.language] = (languages[repo.language] || 0) + 1;
    }

    let totalCommits = 0;
    if (commitsRes?.ok) {
      const c = (await commitsRes.json()) as { total_count?: number };
      totalCommits = c.total_count || 0;
    }

    const repos = allRepos
      .filter((r) => !r.name.startsWith(".") && r.description)
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 6)
      .map(({ name, description, html_url, stargazers_count, forks_count, language, updated_at, topics }) => ({
        name, description, html_url, stargazers_count, forks_count, language, updated_at, topics,
      }));

    return NextResponse.json(
      { user: { public_repos: user.public_repos, followers: user.followers }, repos, languages, totalCommits },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch {
    return NextResponse.json({ error: "github_unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
