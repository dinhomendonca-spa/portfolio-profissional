
const GITHUB_USERNAME = "dinhomendonca-spa";

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  fork: boolean;
  archived: boolean;
}

export interface GithubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export async function getRepositories(): Promise<Repository[]> {
  try {
    const repositories: Repository[] = [];

    for (let page = 1; ; page++) {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100&page=${page}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
          next: {
            revalidate: 3600,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao consultar repositórios");
      }

      const data: Repository[] = await response.json();

      repositories.push(...data);

      if (data.length < 100) break;
    }

    return repositories.filter(
      (repo) => !repo.fork && !repo.archived
    );
  } catch (error) {
    console.error("GitHub API:", error);
    return [];
  }
}

export async function getGithubProfile(): Promise<GithubProfile | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Erro ao consultar perfil");
    }

    return await response.json();
  } catch (error) {
    console.error("GitHub Profile:", error);
    return null;
  }
}

export async function getGithubStats() {
  const [profile, repositories] = await Promise.all([
    getGithubProfile(),
    getRepositories(),
  ]);

  const stars = repositories.reduce(
    (total, repo) => total + repo.stargazers_count,
    0
  );

  const languages = new Set(
    repositories
      .map((repo) => repo.language)
      .filter(Boolean)
  );

  return {
    repositories: profile?.public_repos ?? null,
    followers: profile?.followers ?? null,
    stars: repositories.length ? stars : null,
    languages: repositories.length ? languages.size : null,
  };
}
