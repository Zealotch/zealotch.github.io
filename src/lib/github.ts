import type { CollectionEntry } from 'astro:content';

export type ProjectData = CollectionEntry<'projects'>['data'];

export interface EnrichedProject extends ProjectData {
  stars?: number;
  repoUpdatedAt?: string;
  repoPushedAt?: string;
}

export interface GitHubProfileSnapshot {
  handle: string;
  url: string;
  publicRepos: number | null;
  followers: number | null;
  updatedAt: string | null;
}

export interface GitHubSyncResult {
  profile: GitHubProfileSnapshot;
  projects: EnrichedProject[];
  totalProjectStars: number | null;
  syncedAtWib: string;
}

const GITHUB_USER = 'Zealotch';
const REQUEST_TIMEOUT_MS = 8000;

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  updated_at?: string;
}

interface GitHubRepoResponse {
  stargazers_count?: number;
  updated_at?: string;
  pushed_at?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  html_url?: string;
}

const formatWibDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);

const getHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'zealotch-portfolio-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
};

const fetchJson = async <T>(url: string): Promise<T | null> => {
  try {
    const response = await fetch(url, {
      headers: getHeaders(),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
};

const extractOwnerRepo = (repoUrl: string): string | null => {
  const match = repoUrl.match(/^https:\/\/github\.com\/zealotch\/([^/?#]+)/i);
  return match?.[1] ?? null;
};

export const syncProjectsWithGitHub = async (
  baseProjects: ProjectData[]
): Promise<GitHubSyncResult> => {
  const syncedAtWib = formatWibDate(new Date());

  const [userRes, enrichedProjects] = await Promise.all([
    fetchJson<GitHubUserResponse>(`https://api.github.com/users/${GITHUB_USER}`),
    Promise.all(
      baseProjects.map(async (project): Promise<EnrichedProject> => {
        const repoName = extractOwnerRepo(project.repoUrl);
        if (!repoName) return { ...project };

        const [repoRes, releaseRes] = await Promise.all([
          fetchJson<GitHubRepoResponse>(`https://api.github.com/repos/${GITHUB_USER}/${repoName}`),
          fetchJson<GitHubReleaseResponse>(
            `https://api.github.com/repos/${GITHUB_USER}/${repoName}/releases/latest`
          ),
        ]);

        return {
          ...project,
          version: releaseRes?.tag_name ?? project.version,
          releaseUrl:
            project.releaseUrl ??
            (releaseRes?.tag_name
              ? `https://github.com/${GITHUB_USER}/${repoName}/releases`
              : undefined),
          stars: typeof repoRes?.stargazers_count === 'number' ? repoRes.stargazers_count : undefined,
          repoUpdatedAt: repoRes?.updated_at,
          repoPushedAt: repoRes?.pushed_at,
        };
      })
    ),
  ]);

  const starValues = enrichedProjects
    .map((p) => p.stars)
    .filter((value): value is number => typeof value === 'number');

  return {
    profile: {
      handle: GITHUB_USER,
      url: `https://github.com/${GITHUB_USER}`,
      publicRepos: typeof userRes?.public_repos === 'number' ? userRes.public_repos : null,
      followers: typeof userRes?.followers === 'number' ? userRes.followers : null,
      updatedAt: userRes?.updated_at ?? null,
    },
    projects: enrichedProjects,
    totalProjectStars: starValues.length > 0 ? starValues.reduce((sum, n) => sum + n, 0) : null,
    syncedAtWib,
  };
};
